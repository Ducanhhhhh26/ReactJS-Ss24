import React, { useState } from 'react';

interface ContactFormProps {
    onAdd: (name: string, phone: string) => boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ onAdd }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const [error, setError] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!name.trim() || !phone.trim()) {
            setError('Tên và số điện thoại không được để trống');
            return;
        }
        const ok = onAdd(name, phone);
        if (!ok) {
            setError('Số điện thoại đã tồn tại hoặc dữ liệu không hợp lệ');
            return;
        }
        setName('');
        setPhone('');
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, marginBottom: 20, alignItems: 'center', background: '#fff', padding: 16, borderRadius: 8 }}>
            <span style={{ color: '#388e3c', fontWeight: 600, fontSize: 20 }}><i className="fa fa-user-plus" /> Thêm liên hệ mới</span>
            <input
                type="text"
                placeholder="Tên liên hệ"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ flex: 1, padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
            />
            <input
                type="text"
                placeholder="Số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ flex: 1, padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
            />
            <button type="submit" style={{ background: '#388e3c', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', fontWeight: 600 }}>Thêm</button>
            {error && <div style={{ color: 'red', marginLeft: 8 }}>{error}</div>}
        </form>
    );
};

export default ContactForm;
