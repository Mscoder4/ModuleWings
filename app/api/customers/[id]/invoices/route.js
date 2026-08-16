import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
    try {
        const { id } = await params;
        
        if (!id) {
            return NextResponse.json({ error: "Customer ID is required" }, { status: 400 });
        }

        // Fetch invoices for this user
        const invoices = await prisma.invoice.findMany({
            where: { user_id: parseInt(id, 10) },
            select: {
                id: true,
                invoice_code: true,
                invoice_date: true,
                total_amount: true,
                status: true,
                order_code: true
            }
        });

        return NextResponse.json(invoices);
    } catch (error) {
        console.error("Error fetching customer invoices:", error);
        return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
    }
}