import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        let { user_id, invoice_id, recipient_email, email_uidentifier, subject, email_type } = body;

        if (!recipient_email || !subject || !email_type) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Generate unique identifier if not provided
        if (!email_uidentifier) {
            email_uidentifier = "EML-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
        }

        // Fetch user_id from invoice if missing
        if (!user_id && invoice_id) {
            const invResult = await query("SELECT user_id FROM invoices WHERE id = ?", [invoice_id]);
            if (invResult.length > 0) {
                user_id = invResult[0].user_id;
            }
        }

        const sql = `INSERT INTO email_logs (user_id, invoice_id, recipient_email, email_uidentifier, subject, email_type) VALUES (?, ?, ?, ?, ?, ?)`;
        await query(sql, [user_id || null, invoice_id || null, recipient_email, email_uidentifier, subject, email_type]);

        return NextResponse.json({ success: true, message: "Email log created", email_uidentifier }, { status: 201 });
    } catch (error) {
        console.error("Error creating email log:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}

export async function GET(req) {
    try {
        const url = new URL(req.url);
        const user_id = url.searchParams.get("user_id");

        if (!user_id) {
            return NextResponse.json({ error: "Missing user_id parameter" }, { status: 400 });
        }

        const sql = `SELECT * FROM email_logs WHERE user_id = ? ORDER BY sent_at DESC`;
        const logs = await query(sql, [user_id]);

        return NextResponse.json({ success: true, logs }, { status: 200 });
    } catch (error) {
        console.error("Error fetching email logs:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
