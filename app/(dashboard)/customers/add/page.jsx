"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCustomerPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        type: 'Business',
        salutation: '',
        firstName: '',
        lastName: '',
        company: '',
        display_name: '',
        currency: 'INR',
        email: '',
        phoneWorkCode: '+91',
        phoneWorkNumber: '',
        phoneMobileCode: '+91',
        phoneMobileNumber: '',
        lang: 'English'
    });

    const [toast, setToast] = useState({ show: false, message: "", type: "error" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const showToast = (message, type = "error") => {
        setToast({ show: true, message, type });
        setTimeout(() => setToast(prev => ({ ...prev, show: false })), 3000);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleTypeChange = (type) => {
        setFormData(prev => ({ ...prev, type }));
    };

    const handleSubmit = async () => {
        if (!formData.firstName || !formData.email) {
            showToast("First Name and Email are required.", "error");
            return;
        }

        setIsSubmitting(true);
        try {
            const payload = {
                ...formData,
                phoneWork: formData.phoneWorkNumber ? `${formData.phoneWorkCode} ${formData.phoneWorkNumber}` : '',
                phoneMobile: formData.phoneMobileNumber ? `${formData.phoneMobileCode} ${formData.phoneMobileNumber}` : ''
            };

            const res = await fetch('/api/customers/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await res.json();

            if (res.ok) {
                showToast("Customer added successfully", "success");
                setTimeout(() => {
                    router.push('/customers');
                }, 1500);
            } else {
                showToast(data.error || "Failed to add customer", "error");
            }
        } catch (err) {
            console.error(err);
            showToast("Server communication failed.", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <link rel="stylesheet" href="/assets/css/customer-add.css" />
            
            {toast.show && (
                <div className={`toast-notification ${toast.type}`}>
                    {toast.message}
                </div>
            )}
            
            <div className="add-customer-container">
                <div className="add-customer-card">
                    <h1 className="add-customer-header">New Customer</h1>
                    
                    <form onSubmit={(e) => e.preventDefault()}>
                        
                        {/* Customer Type */}
                        <div className="form-row">
                            <div className="form-label">Customer Type</div>
                            <div className="form-inputs radio-group">
                                <label>
                                    <input 
                                        type="radio" 
                                        name="customerType" 
                                        checked={formData.type === 'Business'} 
                                        onChange={() => handleTypeChange('Business')} 
                                    />
                                    Business
                                </label>
                                <label>
                                    <input 
                                        type="radio" 
                                        name="customerType" 
                                        checked={formData.type === 'Individual'} 
                                        onChange={() => handleTypeChange('Individual')}
                                    />
                                    Individual
                                </label>
                            </div>
                        </div>

                        {/* Primary Contact */}
                        <div className="form-row">
                            <div className="form-label">Primary Contact</div>
                            <div className="form-inputs">
                                <select 
                                    className="select-field" 
                                    style={{ width: '140px' }} 
                                    name="salutation"
                                    value={formData.salutation}
                                    onChange={handleChange}
                                >
                                    <option value="" disabled hidden>Salutation</option>
                                    <option value="Mr.">Mr.</option>
                                    <option value="Mrs.">Mrs.</option>
                                    <option value="Ms.">Ms.</option>
                                    <option value="Dr.">Dr.</option>
                                </select>
                                <input 
                                    type="text" 
                                    className="input-field" 
                                    placeholder="First Name"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                />
                                <input 
                                    type="text" 
                                    className="input-field" 
                                    placeholder="Last Name"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Company Name */}
                        <div className="form-row">
                            <div className="form-label">Company Name</div>
                            <div className="form-inputs">
                                <input 
                                    type="text" 
                                    className="input-field full" 
                                    placeholder="Company Name"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Display Name */}
                        <div className="form-row">
                            <div className="form-label">Display Name</div>
                            <div className="form-inputs">
                                <input 
                                    type="text" 
                                    className="input-field full" 
                                    placeholder="Select or type to add"
                                    name="display_name"
                                    value={formData.display_name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Currency */}
                        <div className="form-row">
                            <div className="form-label">Currency</div>
                            <div className="form-inputs">
                                <select 
                                    className="select-field currency"
                                    name="currency"
                                    value={formData.currency}
                                    onChange={handleChange}
                                >
                                    <option value="INR">INR- Indian Rupee</option>
                                    <option value="USD">USD- US Dollar</option>
                                    <option value="EUR">EUR- Euro</option>
                                    <option value="GBP">GBP- British Pound</option>
                                </select>
                            </div>
                        </div>

                        {/* Email Address */}
                        <div className="form-row">
                            <div className="form-label">Email Address</div>
                            <div className="form-inputs">
                                <div className="email-wrapper full">
                                    <img src="/assets/icons/mail_grey.svg" alt="Email" className="email-icon" />
                                    <input 
                                        type="email" 
                                        className="input-field email" 
                                        placeholder="Email Address"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="form-row">
                            <div className="form-label">Phone</div>
                            <div className="form-inputs ph">
                                <div className="phone-group">
                                    <select 
                                        className="select-field"
                                        name="phoneWorkCode"
                                        value={formData.phoneWorkCode}
                                        onChange={handleChange}
                                    >
                                        <option value="+91">+91</option>
                                        <option value="+1">+1</option>
                                        <option value="+44">+44</option>
                                    </select>
                                    <input 
                                        type="text" 
                                        className="input-field" 
                                        placeholder="Work"
                                        name="phoneWorkNumber"
                                        value={formData.phoneWorkNumber}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="phone-group">
                                    <select 
                                        className="select-field"
                                        name="phoneMobileCode"
                                        value={formData.phoneMobileCode}
                                        onChange={handleChange}
                                    >
                                        <option value="+91">+91</option>
                                        <option value="+1">+1</option>
                                        <option value="+44">+44</option>
                                    </select>
                                    <input 
                                        type="text" 
                                        className="input-field" 
                                        placeholder="Mobile"
                                        name="phoneMobileNumber"
                                        value={formData.phoneMobileNumber}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Customer Language */}
                        <div className="form-row">
                            <div className="form-label">Customer Language</div>
                            <div className="form-inputs">
                                <select 
                                    className="select-field language"
                                    name="lang"
                                    value={formData.lang}
                                    onChange={handleChange}
                                >
                                    <option value="English">English</option>
                                    <option value="Hindi">Hindi</option>
                                    <option value="Spanish">Spanish</option>
                                </select>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="form-actions">
                            <button 
                                type="button" 
                                className="btn-save" 
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Saving..." : "Save"}
                            </button>
                            <button 
                                type="button" 
                                className="btn-cancel" 
                                onClick={() => router.back()}
                                disabled={isSubmitting}
                            >
                                Cancel
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </>
    );
}
