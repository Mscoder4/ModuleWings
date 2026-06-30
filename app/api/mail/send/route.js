import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
    try {
        const { to, cc, subject, html } = await req.json();

        if (!to || !subject || !html) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Configure Nodemailer transporter using credentials from .env.local
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASSWORD
            }
        });

        // Setup email data
        const mailOptions = {
            from: `"Module Wings" <${process.env.SMTP_USER}>`,
            to: to,
            cc: cc || "",
            subject: subject,
            html: html
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        console.log("Message sent: %s", info.messageId);

        return NextResponse.json({ success: true, messageId: info.messageId });
    } catch (err) {
        console.error("API Mail Send Error:", err);
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }
}
