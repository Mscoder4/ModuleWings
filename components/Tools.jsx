"use client";

import { usePathname, useRouter } from 'next/navigation';

export default function Tools() {
    const pathname = usePathname() || '';
    const router = useRouter();
    
    // Map the 'New' button based on current section
    let newRoute = '/invoices/create'; // Default to invoice creation as requested
    if (pathname.startsWith('/orders')) newRoute = '/orders/create';
    if (pathname.startsWith('/customers')) newRoute = '/customers/add';

    return (
        <div className="tools-container">
            <div className="search-bar">
                <input name="search" type="text" placeholder="Search for anything..." />
                <button className="search-btn">
                    <img src="/assets/icons/search.svg" alt="Search" />
                </button>
            </div>

            <button className="new-btn" onClick={() => router.push(newRoute)}>
                <span>New</span>
            </button>

            <div className="divider"></div>

            <div className="tool-actions">
                <div className="action-item">
                    <img src="/assets/icons/notification.svg" alt="Notifications" />
                </div>
                <div className="action-item">
                    <span>Settings</span>
                </div>
                <div className="action-item">
                    <span>Menu</span>
                </div>
            </div>
        </div>
    );
}
