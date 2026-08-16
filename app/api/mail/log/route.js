import prisma from "@/lib/db";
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
            const invoice = await prisma.invoice.findUnique({
                where: { id: parseInt(invoice_id, 10) },
                select: { user_id: true }
            });
            if (invoice) {
                user_id = invoice.user_id;
            }
        }

        const newLog = await prisma.emailLog.create({
            data: {
                user_id: user_id ? parseInt(user_id, 10) : null,
                invoice_id: invoice_id ? parseInt(invoice_id, 10) : null,
                recipient_email,
                email_uidentifier,
                subject,
                email_type
            }
        });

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

        const logs = await prisma.emailLog.findMany({
            where: { user_id: parseInt(user_id, 10) },
            orderBy: { sent_at: 'desc' }
        });

        return NextResponse.json({ success: true, logs }, { status: 200 });
    } catch (error) {
        console.error("Error fetching email logs:", error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}
