"use server";

import prisma from "@/lib/db";

export async function getNextInvoiceSequence(userId) {
    if (!userId) return 1;
    try {
        const result = await prisma.invoice.aggregate({
            _max: { invoice_sequence: true },
            where: { user_id: parseInt(userId, 10) }
        });
        const m = result._max.invoice_sequence || 0;
        return m + 1;
    } catch (err) {
        console.error("Error fetching next invoice sequence:", err);
        return 1;
    }
}
