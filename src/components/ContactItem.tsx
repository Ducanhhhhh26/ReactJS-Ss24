import React, { useState } from 'react';
import type { Contact } from './ContactManager';
import { FaRegTrashAlt, FaEdit } from 'react-icons/fa';
interface ContactItemProps {
    contact: Contact;
    onEdit: (id: number, name: string, phone: string) => boolean;
    onDeleteRequest: (id: number) => void; // request parent to confirm delete
}

const ContactItem: React.FC<ContactItemProps> = ({ contact, onEdit, onDeleteRequest }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(contact.name);
    const [phone, setPhone] = useState(contact.phone);

    const [error, setError] = useState<string | null>(null);

    const handleEdit = () => {
        setError(null);
        if (isEditing) {
            const ok = onEdit(contact.id, name, phone);
            if (!ok) {
                setError('Số điện thoại đã tồn tại hoặc dữ liệu không hợp lệ');
                return;
            }
        }
        setIsEditing(!isEditing);
    };

    return (
        <tr>
            <td style={{ padding: 8, verticalAlign: 'middle' }}>
                {isEditing ? (
                    <input value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 6, borderRadius: 4, border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' }} />
                ) : (
                    <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{contact.name}</div>
                )}
            </td>
            <td style={{ padding: 8, verticalAlign: 'middle' }}>
                {isEditing ? (
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: 6, borderRadius: 4, border: '1px solid #ccc', width: '100%', boxSizing: 'border-box' }} />
                ) : (
                    contact.phone
                )}
            </td>
            <td style={{ padding: 8, verticalAlign: 'middle', whiteSpace: 'nowrap' }}>
                <button
                    onClick={handleEdit}
                    style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 12px', marginRight: 8, fontWeight: 600, minWidth: 84 }}
                >
                    <FaEdit style={{ marginRight: 6 }} /> {isEditing ? 'Lưu' : 'Sửa'}
                </button>
                <button
                    onClick={() => onDeleteRequest(contact.id)}
                    style={{ background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 12px', fontWeight: 600, minWidth: 84 }}
                >
                    <FaRegTrashAlt style={{ marginRight: 6 }} /> Xóa
                </button>
                {error && <div style={{ color: 'red', marginTop: 6 }}>{error}</div>}
            </td>
        </tr>
    );
};

export default ContactItem;
