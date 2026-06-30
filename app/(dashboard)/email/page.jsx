"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useMemo, useEffect, useRef, useState } from "react";
import { generateInvoiceEmailHtml, generateReceiptEmailHtml } from "../../../lib/emailTemplate";

function EmailPageContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const type = searchParams.get('type') || 'invoice';
    const isReceipt = type === 'receipt';
    const iframeRef = useRef(null);
    const previewBoxRef = useRef(null);
    const customScrollbarRef = useRef(null);
    const [iframeHeight, setIframeHeight] = useState(150);

    const dummyData = {
        clientName: "Client Name",
        invoiceAmount: "5000.00",
        invoiceNo: "CN0001",
        invoiceDate: "dd mm yyyy",
        dueDate: "dd mm yyyy",
        downloadLink: "#"
    };

    const finalHtml = useMemo(() => {
        return isReceipt ? generateReceiptEmailHtml(dummyData) : generateInvoiceEmailHtml(dummyData);
    }, [isReceipt]);

    useEffect(() => {
        const adjustHeight = () => {
            if (iframeRef.current && iframeRef.current.contentWindow) {
                try {
                    const doc = iframeRef.current.contentWindow.document;
                    if (doc && doc.documentElement) {
                        const height = doc.documentElement.scrollHeight;
                        if (height > 150) {
                            iframeRef.current.style.height = height + 'px';
                            setIframeHeight(height);
                        }
                    }
                } catch (e) {
                    // Ignore CORS if sandbox applies
                }
            }
        };

        const interval = setInterval(adjustHeight, 100);
        setTimeout(() => clearInterval(interval), 3000); 

        return () => clearInterval(interval);
    }, [finalHtml]);

    return (
        <div className="email-page-wrapper">
            <link rel="stylesheet" href="/assets/css/email.css" />
            
            <div className="email-main-box">
                <div className="email-title">Email to Customer Name</div>
                
                <div className="email-form">
                    <div className="email-row email-row-exact">
                        <div className="email-label">From</div>
                        <div className="email-input-wrapper">
                            <input type="text" className="email-input" defaultValue="Danish A. <billing@modulewings.com>" readOnly />
                        </div>
                    </div>
                    <div className="email-row email-row-exact">
                        <div className="email-label">Send to</div>
                        <div className="email-input-wrapper">
                            <input type="text" className="email-input" defaultValue="Client Name <client.name@gmail.com>" readOnly />
                            <button className="email-change-btn">Change</button>
                        </div>
                    </div>
                    <div className="email-row email-row-exact">
                        <div className="email-label">Cc</div>
                        <div className="email-input-wrapper">
                            <input type="text" className="email-input" defaultValue="<designerdanish4@gmail.com>" />
                            <button className="email-change-btn">Change</button>
                        </div>
                    </div>
                    <div className="email-row email-row-exact">
                        <div className="email-label">Subject</div>
                        <div className="email-input-wrapper">
                            <input type="text" className="email-input" defaultValue={isReceipt ? "Payment Acknowledgment - Thank You for Your Payment" : "Invoice - CN0001 from Module Wings"} />
                        </div>
                    </div>
                </div>

                <div 
                    className="email-preview-box" 
                    ref={previewBoxRef}
                    onScroll={(e) => {
                        if (customScrollbarRef.current && customScrollbarRef.current.scrollTop !== e.target.scrollTop) {
                            customScrollbarRef.current.scrollTop = e.target.scrollTop;
                        }
                    }}
                >
                    <iframe
                        ref={iframeRef}
                        srcDoc={finalHtml}
                        title="Email Preview"
                        scrolling="no"
                        style={{ display: 'block', width: '100%', border: 'none' }}
                    />
                </div>
                
                <div 
                    className="custom-scrollbar"
                    ref={customScrollbarRef}
                    onScroll={(e) => {
                        if (previewBoxRef.current && previewBoxRef.current.scrollTop !== e.target.scrollTop) {
                            previewBoxRef.current.scrollTop = e.target.scrollTop;
                        }
                    }}
                >
                    <div style={{ height: `${iframeHeight}px` }}></div>
                </div>
            </div>

            <div className="email-actions">
                <button className="email-save-btn" onClick={() => router.back()}>Save</button>
                <button className="email-cancel-btn" onClick={() => router.back()}>Cancel</button>
            </div>
        </div>
    );
}

export default function EmailPage() {
    return (
        <Suspense fallback={<div style={{padding: '20px'}}>Loading...</div>}>
            <EmailPageContent />
        </Suspense>
    );
}
