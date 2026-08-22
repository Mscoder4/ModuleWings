import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get("id");
        const orders = await prisma.order.findMany({
            where: { user_id: parseInt(id, 10) },
            select: { id: true, order_code: true, service_number: true }
        });
        return NextResponse.json({orders});
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}