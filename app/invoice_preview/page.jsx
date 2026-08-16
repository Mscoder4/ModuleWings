import prisma from "@/lib/db";
import PreviewClient from "./PreviewClient";

export default async function InvoicePreviewPage({ searchParams }) {
    const params = await searchParams;
    const code = params.code;
    
    if (!code) return <div>Invalid Invoice Code.</div>;

    const invoice = await prisma.invoice.findUnique({
        where: { invoice_code: code },
        select: { id: true }
    });
    
    const id = invoice?.id;

    if (!id) return <div>Invoice not found.</div>;

    return <PreviewClient invoiceId={id} />;
}
