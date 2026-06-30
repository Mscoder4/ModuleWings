import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get("id");
        const invoices = await query(
            `SELECT * FROM invoices WHERE id = ?`, 
            [id]
        );

        if (invoices.length > 0) {
            const user = await query(
                `SELECT display_name AS customer_name, email, phone FROM users WHERE id = ?`,
                [invoices[0].user_id]
            );
            if (user.length > 0) {
                invoices[0].customer_name = user[0].customer_name;
                invoices[0].email = user[0].email;
                invoices[0].phone = user[0].phone;
            }
        }
        const items = await query("SELECT * FROM invoice_items WHERE invoice_id = ?", [id]);
        return NextResponse.json({invoice: invoices, items});
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}