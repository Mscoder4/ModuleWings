import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        let { invoice_id, user_id, order_id, invoice_code, invoice_sequence, order_code, invoice_date, due_date, bill_to_name, subject, subtotal, status, remark, advance_received, discount, total_amount, invoice_items, Amount_recieved } = body;
        
        // Map "sent" to "unpaid" to match the database ENUM
        if (status === "sent") status = "unpaid";
        
        // Initialize Amount_recieved if not provided
        Amount_recieved = Amount_recieved || '0';

        // Ensure total paid (advance + received) never exceeds total_amount in the backend
        const totalPaid = parseFloat(advance_received || 0) + parseFloat(Amount_recieved || 0);
        if (totalPaid > parseFloat(total_amount)) {
            return NextResponse.json({error: "Total payment received cannot exceed the total invoice amount."}, {status: 400});
        }
        
        // If total paid covers total, force status to paid
        if (totalPaid >= parseFloat(total_amount) && parseFloat(total_amount) > 0) {
            status = "paid";
        }

        if (!invoice_id) {
            return NextResponse.json({error: "Invoice ID is missing"}, {status: 400});
        }

        const formatted_invoice_date = invoice_date ? new Date(invoice_date.includes('T') ? invoice_date.split('T')[0] : invoice_date) : null;
        const formatted_due_date = due_date ? new Date(due_date.includes('T') ? due_date.split('T')[0] : due_date) : null;

        await prisma.invoice.update({
            where: { id: parseInt(invoice_id, 10) },
            data: {
                user_id: parseInt(user_id, 10),
                order_id: parseInt(order_id, 10),
                invoice_code,
                invoice_sequence: parseInt(invoice_sequence, 10),
                order_code,
                invoice_date: formatted_invoice_date,
                due_date: formatted_due_date,
                bill_to_name,
                subject,
                subtotal: parseFloat(subtotal),
                status,
                remark: remark || null,
                advance_received: parseFloat(advance_received || 0),
                Amount_recieved: Amount_recieved.toString(),
                discount: parseFloat(discount || 0),
                total_amount: parseFloat(total_amount),
                tax_amount: 0,
                items: {
                    deleteMany: {},
                    create: (invoice_items || []).map(item => ({
                        description: item.description,
                        quantity: parseFloat(item.quantity),
                        unit_price: parseFloat(item.unit_price),
                        line_total: parseFloat(item.line_total),
                        service_name: ''
                    }))
                }
            }
        });
        
        return NextResponse.json({message:"Invoice updated successfully"});
    } catch(err) {
        console.error(err);
        return NextResponse.json({error:"Server error"},{status:500});
    }
}