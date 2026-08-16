"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OrderCreate() {
    const router = useRouter();
    const [orderType, setOrderType] = useState('');
    const [serviceNumber, setServiceNumber] = useState('');
    const [status, setStatus] = useState('');
    const [notes, setNotes] = useState('');
    const [users, setUsers] = useState([]);
    const [userId, setUserId] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    
    useEffect(() => {
        // Fetch users for the dropdown
        fetch('/api/customers/list')
            .then(res => res.json())
            .then(data => {
                if(data.users) setUsers(data.users);
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        if (userId) {
            let url = `/api/order/service_number?user_id=${userId}`;
            
            fetch(url)
                .then(res => res.json())
                .then(data => {
                    if (data.service_number) {
                        setServiceNumber(data.service_number);
                    }
                })
                .catch(console.error);
        } else {
            setServiceNumber('');
        }
    }, [userId]);

    const handleReset = () => {
        setUserId('');
        setOrderType('');
        setStatus('');
        setNotes('');
    };

    const handleCreate = async () => {
        if (!userId || !orderType) {
            alert('Please select both a User and a Type.');
            return;
        }

        setIsCreating(true);
        try {
            const res = await fetch('/api/order/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: userId,
                    order_type: orderType,
                    status: status || 'pending',
                    notes: notes || ''
                })
            });
            const data = await res.json();
            
            if (res.ok) {
                alert('Order created successfully! Order Code: ' + data.order_code);
                router.push('/orders'); // Redirect to orders list
            } else {
                alert('Failed to create order: ' + (data.error || 'Unknown error'));
            }
        } catch (err) {
            console.error(err);
            alert('Server error while creating order.');
        } finally {
            setIsCreating(false);
        }
    };

    return (
        <div style={{ position: 'relative', width: '100%', height: '100vh', boxSizing: 'border-box' }}>
            <style>{`
                .order-input::placeholder {
                    color: rgba(0, 0, 0, 0.5);
                    opacity: 1;
                }
                .custom-select {
                    appearance: none;
                    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6' fill='none'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23000' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
                    background-repeat: no-repeat;
                    background-position: right 10px center;
                }
            `}</style>
            {/* The global sidebar and tools will render automatically around this */}
            
            <div style={{
                position: 'absolute',
                top: '161px',
                left: '295px', 
                width: '580px',
                height: '500px',
                borderRadius: '30px',
                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                border: '1px solid #fff',
                boxSizing: 'border-box',
                fontFamily: 'Satoshi-regular, sans-serif'
            }}>
                {/* First Group */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '20px',
                    paddingLeft: '30px',
                    paddingRight: '30px'
                }}>
                    <div style={{
                        fontFamily: 'Satoshi-regular, sans-serif',
                        fontSize: '15px',
                        color: '#000'
                    }}>
                        Service Number is automatically Generated
                    </div>
                    <button 
                        onClick={() => router.back()}
                        style={{
                            width: '65px',
                            height: '38px',
                            borderRadius: '10px',
                            border: '1px solid #000',
                            backgroundColor: 'transparent',
                            fontFamily: 'Satoshi-medium, sans-serif',
                            fontSize: '13px',
                            color: '#000',
                            cursor: 'pointer'
                        }}
                    >
                        Back
                    </button>
                </div>

                {/* Second Group */}
                <div style={{ marginTop: '15px', paddingLeft: '20px', paddingRight: '20px' }}>
                    <label style={{
                        display: 'block',
                        fontFamily: 'Satoshi-medium, sans-serif',
                        fontSize: '13px',
                        color: '#000',
                        marginBottom: '8px',
                        marginLeft: '10px'
                    }}>User</label>
                    <select 
                        className="custom-select"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        style={{
                            width: '540px',
                            height: '38px',
                            borderRadius: '10px',
                            border: '1px solid #fff',
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            color: userId === "" ? 'rgba(0, 0, 0, 0.5)' : '#000',
                            fontFamily: 'Satoshi-regular, sans-serif',
                            fontSize: '13px',
                            padding: '0 20px',
                            outline: 'none'
                        }}
                    >
                        <option value="">Select user</option>
                        {users.map(u => (
                            <option key={u.id} value={u.id} style={{ color: '#000' }}>
                                {u.display_name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Third Group */}
                <div style={{
                    marginTop: '15px', 
                    paddingLeft: '20px', 
                    paddingRight: '20px',
                    display: 'flex',
                    gap: '10px'
                }}>
                    <div style={{ width: '265px' }}>
                        <label style={{
                            display: 'block',
                            fontFamily: 'Satoshi-medium, sans-serif',
                            fontSize: '13px',
                            color: '#000',
                            marginBottom: '8px',
                            marginLeft: '10px'
                        }}>Type</label>
                        <select 
                            className="custom-select"
                            value={orderType}
                            onChange={(e) => setOrderType(e.target.value)}
                            style={{
                                width: '100%',
                                height: '38px',
                                borderRadius: '10px',
                                border: '1px solid #fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                                color: orderType === '' ? 'rgba(0, 0, 0, 0.5)' : '#000',
                                fontFamily: 'Satoshi-regular, sans-serif',
                                fontSize: '13px',
                                padding: '0 20px',
                                outline: 'none'
                            }}
                        >
                            <option value="">Video (V)</option>
                            <option value="V" style={{ color: '#000' }}>Video (V)</option>
                            <option value="T" style={{ color: '#000' }}>Thumbnail (T)</option>
                            <option value="I" style={{ color: '#000' }}>Both (I)</option>
                        </select>
                    </div>
                    <div style={{ width: '265px' }}>
                        <label style={{
                            display: 'block',
                            fontFamily: 'Satoshi-medium, sans-serif',
                            fontSize: '13px',
                            color: '#000',
                            marginBottom: '8px',
                            marginLeft: '10px'
                        }}>Service number</label>
                        <input 
                            className="order-input"
                            type="text"
                            placeholder="Auto"
                            value={serviceNumber}
                            readOnly
                            style={{
                                width: '100%',
                                height: '38px',
                                borderRadius: '10px',
                                border: '1px solid #fff',
                                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                                color: '#000',
                                fontFamily: 'Satoshi-regular, sans-serif',
                                fontSize: '13px',
                                padding: '0 20px',
                                outline: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>
                </div>

                {/* Fourth Group (Status) */}
                <div style={{ marginTop: '15px', paddingLeft: '20px', paddingRight: '20px' }}>
                    <label style={{
                        display: 'block',
                        fontFamily: 'Satoshi-medium, sans-serif',
                        fontSize: '13px',
                        color: '#000',
                        marginBottom: '8px',
                        marginLeft: '10px'
                    }}>Status</label>
                    <select 
                        className="custom-select"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        style={{
                            width: '540px',
                            height: '38px',
                            borderRadius: '10px',
                            border: '1px solid #fff',
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            color: status === '' ? 'rgba(0, 0, 0, 0.5)' : '#000',
                            fontFamily: 'Satoshi-regular, sans-serif',
                            fontSize: '13px',
                            padding: '0 20px',
                            outline: 'none'
                        }}
                    >
                        <option value="">Pending</option>
                        <option value="pending" style={{ color: '#000' }}>Pending</option>
                        <option value="done" style={{ color: '#000' }}>Done</option>
                    </select>
                </div>

                {/* Fifth Group (Notes) */}
                <div style={{ marginTop: '15px', paddingLeft: '20px', paddingRight: '20px' }}>
                    <label style={{
                        display: 'block',
                        fontFamily: 'Satoshi-medium, sans-serif',
                        fontSize: '13px',
                        color: '#000',
                        marginBottom: '8px',
                        marginLeft: '10px'
                    }}>Notes</label>
                    <textarea 
                        className="order-input"
                        placeholder="Short Remarks (Optional)"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        style={{
                            width: '540px',
                            height: '90px',
                            borderRadius: '10px',
                            border: '1px solid #fff',
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            color: '#000',
                            fontFamily: 'Satoshi-regular, sans-serif',
                            fontSize: '13px',
                            padding: '10px 20px',
                            outline: 'none',
                            resize: 'none',
                            boxSizing: 'border-box'
                        }}
                    ></textarea>
                </div>

                {/* Sixth Group (Buttons) */}
                <div style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '30px',
                    display: 'flex',
                    gap: '15px'
                }}>
                    <button 
                        onClick={handleCreate}
                        disabled={isCreating}
                        style={{
                            width: '75px',
                            height: '38px',
                            borderRadius: '10px',
                            border: 'none',
                            backgroundColor: isCreating ? '#888' : '#0c36ff', // Match the blue from the screenshot
                            color: '#fff',
                            fontFamily: 'Satoshi-medium, sans-serif',
                            fontSize: '13px',
                            cursor: isCreating ? 'not-allowed' : 'pointer'
                        }}>
                        {isCreating ? '...' : 'Create'}
                    </button>
                    <button 
                        onClick={handleReset}
                        style={{
                            width: '75px',
                            height: '38px',
                            borderRadius: '10px',
                            border: '1px solid #000',
                            backgroundColor: 'transparent',
                            color: '#000',
                            fontFamily: 'Satoshi-medium, sans-serif',
                            fontSize: '13px',
                            cursor: 'pointer'
                        }}>
                        Reset
                    </button>
                </div>

            </div>
        </div>
    );
}
