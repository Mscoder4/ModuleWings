import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

function getInitials(name) {
    if (!name) return 'XX';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) {
        return parts[0].substring(0, 2).toUpperCase().padEnd(2, 'X');
    }
    return (parts[0][0] + parts[1][0]).toUpperCase();
}

export async function POST(req) {
    try {
        const body = await req.json();
        const { user_id, order_type, notes, status } = body;

        if (!user_id || !order_type) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Fetch max service_number for this user safely
        const maxOrder = await prisma.order.aggregate({
            _max: { service_number: true },
            where: { user_id: parseInt(user_id, 10) }
        });
        
        let nextServiceNumber = 1;
        if (maxOrder._max.service_number !== null) {
            nextServiceNumber = maxOrder._max.service_number + 1;
        }

        // Fetch user details to generate initials
        const user = await prisma.user.findUnique({
            where: { id: parseInt(user_id, 10) },
            select: { display_name: true }
        });

        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        
        const displayName = user.display_name;
        const initials = getInitials(displayName);
        
        // Generate order code (e.g. MSV001)
        const paddedNum = String(nextServiceNumber).padStart(3, '0');
        const orderCode = `${initials}${order_type}${paddedNum}`;

        const newOrder = await prisma.order.create({
            data: {
                user_id: parseInt(user_id, 10),
                order_code: orderCode,
                order_type: order_type,
                service_number: nextServiceNumber,
                notes: notes || null,
                status: status || 'pending'
            }
        });

        return NextResponse.json({ 
            success: true, 
            message: "Order created successfully",
            order_id: newOrder.id,
            order_code: orderCode
        });

    } catch (error) {
        console.error("Order creation error:", error);
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
