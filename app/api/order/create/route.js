import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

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
        const maxRows = await query('SELECT MAX(service_number) as max_num FROM orders WHERE user_id = ?', [user_id]);
        let nextServiceNumber = 1;
        if (maxRows && maxRows.length > 0 && maxRows[0].max_num !== null) {
            nextServiceNumber = parseInt(maxRows[0].max_num, 10) + 1;
        }

        // Fetch user details to generate initials
        const userRows = await query('SELECT display_name FROM users WHERE id = ?', [user_id]);
        if (!userRows || userRows.length === 0) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        
        const displayName = userRows[0].display_name;
        const initials = getInitials(displayName);
        
        // Generate order code (e.g. MSV001)
        const paddedNum = String(nextServiceNumber).padStart(3, '0');
        const orderCode = `${initials}${order_type}${paddedNum}`;

        const insertSql = `
            INSERT INTO orders (user_id, order_code, order_type, service_number, notes, status)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const insertParams = [user_id, orderCode, order_type, nextServiceNumber, notes || null, status || 'pending'];
        
        const result = await query(insertSql, insertParams);

        return NextResponse.json({ 
            success: true, 
            message: "Order created successfully",
            order_id: result.insertId,
            order_code: orderCode
        });

    } catch (error) {
        console.error("Order creation error:", error);
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
