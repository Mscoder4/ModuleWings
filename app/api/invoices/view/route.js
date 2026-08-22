import prisma from "@/lib/db";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { generatePdfBuffer } from "@/lib/pdfGenerator";

export async function GET(req) {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get("id");
        const downloadPdf = url.searchParams.get("downloadPdf") === "true";
        const invoiceData = await prisma.invoice.findUnique({
            where: { id: parseInt(id, 10) },
            include: {
                user: {
                    select: { display_name: true, email: true, phone: true }
                },
                items: true
            }
        });

        let invoices = [];
        let items = [];

        if (invoiceData) {
            invoices = [{
                ...invoiceData,
                customer_name: invoiceData.user?.display_name,
                email: invoiceData.user?.email,
                phone: invoiceData.user?.phone
            }];
            items = invoiceData.items;
        }
        
        if (downloadPdf && invoices.length > 0) {
            const invoice = invoices[0];
            const templatePath = path.join(process.cwd(), "public", "assets", "template_pdf.html");
            let tpl = fs.readFileSync(templatePath, "utf8");

            const formatDate = (dateString) => {
                if (!dateString) return "";
                const date = new Date(dateString);
                const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                return `${String(date.getDate()).padStart(2, '0')} ${months[date.getMonth()]} ${date.getFullYear()}`;
            };

            const formatCurrency = (amount) => {
                return `<span style="font-family: Arial, sans-serif;">&#8377;</span>&nbsp;${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
            };

            const clientName = (invoice.bill_to_name || "").trim() || "Client Name";
            const subtotal = parseFloat(invoice.subtotal) || 0;
            const total = parseFloat(invoice.total_amount) || 0;
            const discount = parseFloat(invoice.discount) || 0;
            const advance = parseFloat(invoice.advance_received) || 0;
            const amountReceived = parseFloat(invoice.Amount_recieved) || 0;
            const totalPaid = advance + amountReceived;
            const finalBalance = total - totalPaid > 0 ? total - totalPaid : 0;

            let itemsHtml = "";
            items.forEach((it, i) => {
                const n = i + 1;
                const desc = it.description || it.service_name || "";
                const qty = parseFloat(it.quantity).toFixed(2);
                const rate = formatCurrency(it.unit_price);
                const amt = formatCurrency(it.line_total);
                itemsHtml += `
                    <tr>
                        <td class="col-hash">${n}</td>
                        <td class="col-desc">${desc}</td>
                        <td class="col-qty center">${qty}</td>
                        <td class="col-rate center">${rate}</td>
                        <td class="col-amt center">${amt}</td>
                    </tr>
                `;
            });

            const discRow = discount > 0 ? `<tr><td class="lbl">- Discount</td><td class="val">${formatCurrency(discount)}</td></tr>` : "";
            const advRow = totalPaid > 0 ? `<tr><td class="lbl">- Paid Amount</td><td class="val">${formatCurrency(totalPaid)}</td></tr>` : "";

            tpl = tpl.replace('{{CLIENT_NAME}}', clientName);
            tpl = tpl.replace('{{INVOICE_DATE}}', formatDate(invoice.invoice_date));
            tpl = tpl.replace('{{INVOICE_CODE}}', invoice.invoice_code || "");
            tpl = tpl.replace('{{SUBJECT}}', invoice.subject || "");
            tpl = tpl.replace('{{ITEMS_BODY}}', itemsHtml);
            tpl = tpl.replace('{{DISCOUNT_ROW}}', discRow);
            tpl = tpl.replace('{{ADVANCE_ROW}}', advRow);
            tpl = tpl.replace('{{SUBTOTAL}}', formatCurrency(subtotal));
            tpl = tpl.replace('{{TOTAL}}', formatCurrency(finalBalance));
            tpl = tpl.replace('{{DUE_DATE}}', formatDate(invoice.due_date));
            tpl = tpl.replace('{{TOTAL_DUE}}', `<span style="font-family: Arial, sans-serif;">&#8377;</span>&nbsp;${Math.round(finalBalance).toLocaleString('en-IN')}`);
            
            const getBase64 = (filePath, mimeType) => {
                try {
                    const file = fs.readFileSync(path.join(process.cwd(), "public", filePath));
                    return `data:${mimeType};base64,${file.toString('base64')}`;
                } catch (e) { return ""; }
            };

            tpl = tpl.replace('{{LOGO_SRC}}', getBase64('/assets/images/6.png', 'image/png'));
            tpl = tpl.replace('{{SIGN_SRC}}', getBase64('/assets/images/danishsig.svg', 'image/svg+xml'));
            tpl = tpl.replace('{{FONT_REG}}', getBase64('/assets/fonts/satoshi/Satoshi-Regular.otf', 'font/otf'));
            tpl = tpl.replace('{{FONT_MED}}', getBase64('/assets/fonts/satoshi/Satoshi-Medium.otf', 'font/otf'));
            tpl = tpl.replace('{{FONT_BOLD}}', getBase64('/assets/fonts/satoshi/Satoshi-Bold.otf', 'font/otf'));
            tpl = tpl.replace('{{FONT_BLACK}}', getBase64('/assets/fonts/satoshi/Satoshi-Black.otf', 'font/otf'));
            tpl = tpl.replace('{{MANROPE_REG}}', getBase64('/assets/fonts/Manrope/static/Manrope-Regular.ttf', 'font/ttf'));
            tpl = tpl.replace('{{MANROPE_MED}}', getBase64('/assets/fonts/Manrope/static/Manrope-SemiBold.ttf', 'font/ttf'));
            tpl = tpl.replace('{{MANROPE_BOLD}}', getBase64('/assets/fonts/Manrope/static/Manrope-Bold.ttf', 'font/ttf'));

            const pdfBuffer = await generatePdfBuffer(tpl);
            return new NextResponse(pdfBuffer, {
                status: 200,
                headers: {
                    'Content-Type': 'application/pdf',
                    'Content-Disposition': `inline; filename="Invoice-${invoice.invoice_code || id}.pdf"`
                }
            });
        }
        
        return NextResponse.json({invoice: invoices, items});
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}