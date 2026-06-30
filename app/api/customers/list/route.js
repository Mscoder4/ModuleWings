import { query } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const users = await query(`
            SELECT id, display_name, company_name, email, phone 
            FROM users 
            WHERE is_active = 1 
            ORDER BY display_name ASC
        `);

        const invoices = await query(`
            SELECT user_id, total_amount, advance_received, status 
            FROM invoices 
            WHERE status IN ('unpaid', 'overdue')
        `);

        // Group invoices by user_id
        const receivablesMap = {};
        for (const inv of invoices) {
            if (!receivablesMap[inv.user_id]) receivablesMap[inv.user_id] = 0;
            receivablesMap[inv.user_id] += (parseFloat(inv.total_amount) || 0) - (parseFloat(inv.advance_received) || 0);
        }

        // Map it back to users
        const result = users.map(u => ({
            ...u,
            receivables: receivablesMap[u.id] || 0
        }));
        return NextResponse.json({ users: result });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}