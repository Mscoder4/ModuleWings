import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const invoices = await prisma.invoice.findMany({
            select: { id: true, invoice_date: true, due_date: true, invoice_code: true, order_code: true, bill_to_name: true, status: true, total_amount: true, advance_received: true }
        });
        return NextResponse.json(invoices);
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}