"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useMemo, useEffect, useRef, useState } from "react";
import { generateInvoiceEmailHtml, generateReceiptEmailHtml } from "../../../lib/emailTemplate";

function EmailPageContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const type = searchParams.get('type') || 'invoice';
    const id = searchParams.get('id');
    const isReceipt = type === 'receipt';
    
    const iframeRef = useRef(null);
    const previewBoxRef = useRef(null);
    const customScrollbarRef = useRef(null);
    const [iframeHeight, setIframeHeight] = useState(150);

    const [loadingData, setLoadingData] = useState(true);
    const [isSending, setIsSending] = useState(false);
    const [toast, setToast] = useState({ show: false, message: "", type: "error" });
    
    const showToast = (message, type = "error") => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
    };
    
    const [mailData, setMailData] = useState({
        clientName: "Client Name",
        clientEmail: "",
        invoiceAmount: "0.00",
        invoiceNo: "",
        invoiceDate: "",
        dueDate: "",
        downloadLink: "#"
    });

    const [toEmail, setToEmail] = useState("");
    const [ccEmail, setCcEmail] = useState("<designerdanish4@gmail.com>");
    const [subject, setSubject] = useState("");
    
    const [toEditable, setToEditable] = useState(false);
    const [ccEditable, setCcEditable] = useState(false);
    const toInputRef = useRef(null);
    const ccInputRef = useRef(null);

    useEffect(() => {
        if (id) {
            fetch(`/api/mail/invoice?id=${id}`)
                .then(res => res.json())
                .then(data => {
                    if (data.data) {
                        setMailData(data.data);
                        setToEmail(`${data.data.clientName} <${data.data.clientEmail}>`);
                        setSubject(isReceipt 
                            ? "Payment Acknowledgment - Thank You for Your Payment" 
                            : `Invoice - ${data.data.invoiceNo} from Module Wings`);
                    }
                    setLoadingData(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoadingData(false);
                });
        } else {
            setLoadingData(false);
        }
    }, [id, isReceipt]);

    const finalHtml = useMemo(() => {
        return isReceipt ? generateReceiptEmailHtml(mailData) : generateInvoiceEmailHtml(mailData);
    }, [isReceipt, mailData]);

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

    const handleSend = async () => {
        if (!toEmail.trim()) {
            showToast("Please provide a recipient email address.");
            return;
        }
        if (!subject.trim()) {
            showToast("Please provide an email subject.");
            return;
        }

        setIsSending(true);
        try {
            // Extract pure email addresses if they contain names (e.g. "Name <email@domain.com>")
            const extractEmail = (str) => {
                const match = str.match(/<([^>]+)>/);
                return match ? match[1] : str;
            };

            const payload = {
                to: extractEmail(toEmail),
                cc: extractEmail(ccEmail),
                subject: subject,
                html: finalHtml,
                attachReceiptPdf: isReceipt,
                receiptData: mailData
            };

            const res = await fetch("/api/mail/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            
            if (result.success) {
                // Log the email in the database
                try {
                    await fetch("/api/mail/log", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            invoice_id: id,
                            recipient_email: extractEmail(toEmail),
                            subject: subject,
                            email_type: isReceipt ? 'receipt' : 'invoice'
                        })
                    });
                } catch (logErr) {
                    console.error("Failed to log email:", logErr);
                }

                showToast("Email sent successfully!", "success");
                setTimeout(() => router.back(), 1500);
            } else {
                showToast("Failed to send email: " + (result.error || "Unknown error"));
            }
        } catch (error) {
            console.error(error);
            showToast("Error sending email.");
        } finally {
            setIsSending(false);
        }
    };

    if (loadingData) return <div style={{padding: '50px'}}>Loading invoice data...</div>;

    return (
        <div className="email-page-wrapper">
            <link rel="stylesheet" href="/assets/css/email.css" />
            
            <div className="email-main-box">
                <div className="email-title">Email to {mailData.clientName}</div>
                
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
                            <input type="text" className="email-input" value={toEmail} onChange={(e) => setToEmail(e.target.value)} readOnly={!toEditable} ref={toInputRef} />
                            {!toEditable ? (
                                <button className="email-change-btn" onClick={() => { setToEditable(true); setTimeout(() => toInputRef.current?.focus(), 0); }}>Change</button>
                            ) : (
                                <button className="email-change-btn" onClick={() => setToEditable(false)}>Done</button>
                            )}
                        </div>
                    </div>
                    <div className="email-row email-row-exact">
                        <div className="email-label">Cc</div>
                        <div className="email-input-wrapper">
                            <input type="text" className="email-input" value={ccEmail} onChange={(e) => setCcEmail(e.target.value)} readOnly={!ccEditable} ref={ccInputRef} />
                            {!ccEditable ? (
                                <button className="email-change-btn" onClick={() => { setCcEditable(true); setTimeout(() => ccInputRef.current?.focus(), 0); }}>Change</button>
                            ) : (
                                <button className="email-change-btn" onClick={() => setCcEditable(false)}>Done</button>
                            )}
                        </div>
                    </div>
                    <div className="email-row email-row-exact">
                        <div className="email-label">Subject</div>
                        <div className="email-input-wrapper">
                            <input type="text" className="email-input" value={subject} onChange={(e) => setSubject(e.target.value)} />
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
                <button className="email-save-btn" onClick={handleSend} disabled={isSending}>
                    {isSending ? "Sending..." : "Send"}
                </button>
                <button className="email-cancel-btn" onClick={() => router.back()} disabled={isSending}>Cancel</button>
            </div>
            
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.message}
                </div>
            )}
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
