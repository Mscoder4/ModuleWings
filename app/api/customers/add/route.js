import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { type, salutation, firstName, lastName, currency, phoneWork, phoneMobile, lang, display_name, email, company } = await req.json();

        const newUser = await prisma.user.create({
            data: {
                first_name: firstName,
                last_name: lastName || null,
                salutation: salutation || null,
                email: email,
                phone: phoneWork || null,
                phone_secondary: phoneMobile || null,
                display_name: display_name || null,
                company_name: company || null,
                currency: currency || "INR",
                language: lang || "en",
                customer_type: type.toLowerCase()
            }
        });

        return NextResponse.json({ id: newUser.id, message: "Customer added successfully" });
    } catch (error) {
        console.error("Error adding customer:", error);
        return NextResponse.json({ error: "Failed to add customer" }, { status: 500 });
    }
}