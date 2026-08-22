import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('user_id');

        if (!userId) {
            return NextResponse.json({ error: "user_id is required" }, { status: 400 });
        }

        const maxOrder = await prisma.order.aggregate({
            _max: {
                service_number: true,
            },
            where: {
                user_id: parseInt(userId, 10),
            },
        });
        
        let nextServiceNumber = 1;
        if (maxOrder._max.service_number !== null) {
            nextServiceNumber = maxOrder._max.service_number + 1;
        }

        return NextResponse.json({ service_number: nextServiceNumber });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}