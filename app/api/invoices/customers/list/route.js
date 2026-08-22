import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, first_name: true, last_name: true, salutation: true, email: true }
        });
        return NextResponse.json({users});
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}