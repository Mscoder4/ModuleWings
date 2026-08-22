import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            where: { is_active: true },
            select: { id: true, display_name: true, company_name: true, email: true, phone: true },
            orderBy: { display_name: 'asc' }
        });

        const invoices = await prisma.invoice.findMany({
            where: { status: { in: ['unpaid', 'overdue'] } },
            select: { user_id: true, total_amount: true, advance_received: true, status: true }
        });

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