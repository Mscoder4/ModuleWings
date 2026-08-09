import {query} from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
    try{
        const body = await req.json();
        let {invoice_id, user_id,order_id,invoice_code,invoice_sequence,order_code,invoice_date,due_date,bill_to_name,subject,subtotal,status,remark,advance_received,discount,total_amount,invoice_items, Amount_recieved} = body;
        
        // Map "sent" to "unpaid" to match the database ENUM
        if (status === "sent") status = "unpaid";
        
        // Initialize Amount_recieved if not provided
        Amount_recieved = Amount_recieved || 0;

        // Ensure total paid (advance + received) never exceeds total_amount in the backend
        const totalPaid = parseFloat(advance_received || 0) + parseFloat(Amount_recieved || 0);
        if (totalPaid > parseFloat(total_amount)) {
            return NextResponse.json({error: "Total payment received cannot exceed the total invoice amount."}, {status: 400});
        }
        
        // If total paid covers total, force status to paid
        if (totalPaid >= parseFloat(total_amount) && parseFloat(total_amount) > 0) {
            status = "paid";
        }

        if (!invoice_id) {
            return NextResponse.json({error: "Invoice ID is missing"}, {status: 400});
        }

        const formatted_invoice_date = invoice_date ? (invoice_date.includes('T') ? invoice_date.split('T')[0] : invoice_date) : null;
        const formatted_due_date = due_date ? (due_date.includes('T') ? due_date.split('T')[0] : due_date) : null;

        await query("UPDATE invoices SET user_id = ?, order_id = ?, invoice_code = ?, invoice_sequence = ?, order_code = ?, invoice_date = ?, due_date = ?, bill_to_name = ?, subject = ?, subtotal = ?, status = ?, remark = ?, advance_received = ?, Amount_recieved = ?, discount = ?, total_amount = ?, tax_amount = ? WHERE id = ?", [user_id,order_id,invoice_code,invoice_sequence,order_code,formatted_invoice_date,formatted_due_date,bill_to_name,subject,subtotal,status,remark,advance_received,Amount_recieved,discount,total_amount,0,invoice_id]);
        
        // Delete all existing items
        await query("DELETE FROM invoice_items WHERE invoice_id = ?", [invoice_id]);
        
        // Re-insert new items
        if(invoice_items && invoice_items.length > 0){
            for(const item of invoice_items){
                await query("INSERT INTO invoice_items (invoice_id, description, quantity, unit_price, line_total, service_name) VALUES (?, ?, ?, ?, ?, '')", [invoice_id, item.description, item.quantity, item.unit_price, item.line_total]);
            }
        }
        return NextResponse.json({message:"Invoice updated successfully"});
    }catch(err){
        console.error(err);
        return NextResponse.json({error:"Server error"},{status:500});
    }
}