

import { NextResponse } from "next/server";
import { generatePdfBuffer } from "@/lib/pdfGenerator";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req) {
    try {
        const url = new URL(req.url);
        const id = url.searchParams.get("id") || "preview";

        // Get authentication token from the current request
        const tokenCookie = req.cookies.get("token");

        // Build receipt page URL
        const receiptUrl = new URL(
            `/test-receipt?id=${encodeURIComponent(id)}`,
            req.url
        );

        // Fetch the receipt page with the user's authentication token
        const response = await fetch(receiptUrl.toString(), {
            headers: tokenCookie
                ? {
                    Cookie: `token=${tokenCookie.value}`,
                }
                : {},
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error(
                `Failed to load receipt page: ${response.status} ${response.statusText}`
            );
        }

        // Get rendered HTML
        const html = await response.text();

        // Generate PDF using the centralized PDF generator
        const pdfBuffer = await generatePdfBuffer(html);

        return new NextResponse(pdfBuffer, {
            status: 200,
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": `attachment; filename="Receipt-${id}.pdf"`,
            },
        });
    } catch (error) {
        console.error("PDF Generation Error:", error);

        return NextResponse.json(
            {
                error:
                    "Failed to generate PDF: " +
                    (error instanceof Error
                        ? error.message
                        : String(error)),
            },
            {
                status: 500,
            }
        );
    }
}
