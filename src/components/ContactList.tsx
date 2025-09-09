import React from 'react';
import ContactItem from './ContactItem';
import type { Contact } from './ContactManager';
interface ContactListProps {
    contacts: Contact[];
    onEdit: (id: number, name: string, phone: string) => void;
    onDeleteRequest: (id: number) => void;
}

const ContactList: React.FC<ContactListProps> = ({ contacts, onEdit, onDeleteRequest }) => {
    return (
        <div style={{ background: '#fff', borderRadius: 8, padding: 16, marginBottom: 20 }}>
            <span style={{ color: '#388e3c', fontWeight: 600, fontSize: 20, marginBottom: 10, display: 'block' }}><i className="fa fa-list" /> Danh sách liên hệ</span>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 10, tableLayout: 'fixed' }}>
                <thead>
                    <tr style={{ background: '#f1f1f1' }}>
                        <th style={{ padding: 8, textAlign: 'left', width: '45%' }}>Tên liên hệ</th>
                        <th style={{ padding: 8, textAlign: 'left', width: '30%' }}>Số điện thoại</th>
                        <th style={{ padding: 8, textAlign: 'left', width: '25%' }}>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <ContactItem key={contact.id} contact={contact} onEdit={onEdit} onDeleteRequest={onDeleteRequest} />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ContactList;
