import prisma from "@/lib/db";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function POST(req) {
    try {
        const body = await req.json();
        let { 
            user_id, order_id, invoice_code, invoice_sequence, order_code, 
            invoice_date, due_date, bill_to_name, subject, subtotal, status, remark, 
            advance_received, discount, total_amount, invoice_items 
        } = body;
        
        if (status === "sent") status = "unpaid";
        
        if (parseFloat(advance_received) > parseFloat(total_amount)) {
            return NextResponse.json({error: "Advance received cannot exceed the total invoice amount."}, {status: 400});
        }
        
        if (parseFloat(advance_received) >= parseFloat(total_amount) && parseFloat(total_amount) > 0) {
            status = "paid";
        }
        
        let token = req.headers.get("Authorization")?.split(" ")[1];
        if (!token) {
            token = req.cookies.get("token")?.value;
        }
        
        if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secret);
        
        const created_by_admin_id = payload.admin_id || payload.id;

        const newInvoice = await prisma.invoice.create({
            data: {
                user_id: parseInt(user_id, 10),
                order_id: parseInt(order_id, 10),
                created_by_admin_id: parseInt(created_by_admin_id, 10),
                invoice_code,
                invoice_sequence: parseInt(invoice_sequence, 10),
                order_code,
                invoice_date: new Date(invoice_date),
                due_date: new Date(due_date),
                bill_to_name,
                subject,
                subtotal: parseFloat(subtotal),
                status,
                remark: remark || null,
                advance_received: parseFloat(advance_received || 0),
                Amount_recieved: '0',
                discount: parseFloat(discount || 0),
                total_amount: parseFloat(total_amount),
                tax_amount: 0,
                items: {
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
        
        return NextResponse.json({ message: "Invoice created successfully", id: newInvoice.id });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Server error", details: err.message }, { status: 500 });
    }
}
