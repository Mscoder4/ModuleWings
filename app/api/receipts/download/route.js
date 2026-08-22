// import { NextResponse } from 'next/server';
// import puppeteer from 'puppeteer-core';
// import { getChromeExecutablePath } from '@/lib/pdfGenerator';

// export const runtime = 'nodejs';
// export const dynamic = 'force-dynamic';

// export async function GET(req) {
//     try {
//         const url = new URL(req.url);
//         const id = url.searchParams.get('id') || 'preview';
        
//         // Launch Puppeteer using OS-aware path logic
//         const browser = await puppeteer.launch({
//             executablePath: getChromeExecutablePath(),
//             headless: 'new',
//             args: ['--no-sandbox', '--disable-setuid-sandbox'],
//         });
        
//         const page = await browser.newPage();
        
//         // Inject auth token so the headless browser can bypass the login screen
//         const tokenCookie = req.cookies.get('token');
//         if (tokenCookie) {
//             await page.setCookie({
//                 name: 'token',
//                 value: tokenCookie.value,
//                 domain: 'localhost',
//                 path: '/',
//             });
//         }
        
//         // Set standard A4 viewport size
//         await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
        
//         // Wait until network is idle to ensure web fonts (Satoshi) are fully loaded
//         // Using localhost:3000 because this is a local Next.js dev server endpoint
//         await page.goto(`http://localhost:3000/test-receipt?id=${id}`, {
//             waitUntil: 'networkidle0'
//         });
        
//         // Generate PDF
//         const pdfBuffer = await page.pdf({
//             format: 'A4',
//             printBackground: true,
//             margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' }
//         });
        
//         await browser.close();
        
//         return new NextResponse(pdfBuffer, {
//             status: 200,
//             headers: {
//                 'Content-Type': 'application/pdf',
//                 'Content-Disposition': `attachment; filename="Receipt-${id}.pdf"`
//             }
//         });
//     } catch (error) {
//         console.error('PDF Generation Error:', error);
//         return NextResponse.json({ error: 'Failed to generate PDF: ' + error.message }, { status: 500 });
//     }
// }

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
