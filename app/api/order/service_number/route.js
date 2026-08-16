import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const userId = searchParams.get('user_id');

        if (!userId) {
            return NextResponse.json({ error: "user_id is required" }, { status: 400 });
        }

        let sql = 'SELECT MAX(service_number) as max_num FROM orders WHERE user_id = ?';
        let params = [userId];

        const rows = await query(sql, params);
        
        let nextServiceNumber = 1;
        if (rows && rows.length > 0 && rows[0].max_num !== null) {
            nextServiceNumber = parseInt(rows[0].max_num, 10) + 1;
        }

        return NextResponse.json({ service_number: nextServiceNumber });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}