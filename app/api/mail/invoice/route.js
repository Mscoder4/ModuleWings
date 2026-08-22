import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get("id");
        
        if (!id) {
            return NextResponse.json({ error: "Invoice ID is required" }, { status: 400 });
        }

        const invoice = await prisma.invoice.findUnique({
            where: { id: parseInt(id, 10) },
            include: {
                user: {
                    select: {
                        display_name: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });

        if (!invoice) {
            return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
        }

        // Return a simplified payload ready for the email UI
        const inv = invoice;
        
        // Format dates correctly (dd/mm/yyyy or dd mm yyyy based on existing UI)
        const formatDate = (date) => {
            if (!date) return "N/A";
            const d = new Date(date);
            const day = String(d.getDate()).padStart(2, '0');
            const month = String(d.getMonth() + 1).padStart(2, '0');
            return `${day} ${month} ${d.getFullYear()}`;
        };

        const mailData = {
            clientName: inv.user?.display_name || inv.bill_to_name || "Client Name",
            clientEmail: inv.user?.email || "",
            invoiceAmount: Math.max(0, parseFloat(inv.total_amount || 0) - parseFloat(inv.advance_received || 0) - parseFloat(inv.Amount_recieved || 0)).toFixed(2),
            invoiceNo: inv.invoice_code || inv.id,
            invoiceDate: formatDate(inv.invoice_date),
            dueDate: formatDate(inv.due_date),
            receivedDate: inv.updated_at ? formatDate(inv.updated_at) : formatDate(new Date().toISOString()),
            downloadLink: "#" // Placeholder per user request
        };

        return NextResponse.json({ data: mailData });
    } catch (err) {
        console.error("API Mail Invoice Error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
