import { NextResponse } from "next/server";

export async function GET(req, res, context) {
    const { id } = context.params;
    const query = "SELECT first_name, last_name, email from users WHERE id=" + id;
    const result = await pool.query(query);
    return NextResponse.json({ data: result });
}