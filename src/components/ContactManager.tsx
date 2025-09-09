import React, { useEffect, useState } from 'react';
import ContactForm from './ContactForm';
import ContactList from './ContactList';
import Pagination from './Pagination';
import ConfirmModal from './ConfirmModal';

export interface Contact {
    id: number;
    name: string;
    phone: string;
}

const initialContacts: Contact[] = [
    { id: 1, name: 'Nguyễn Văn A', phone: '0912345678' },
    { id: 2, name: 'Trần Thị B', phone: '0987654321' },
    { id: 3, name: 'Lê Văn C', phone: '0901234567' },
];

const ContactManager: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>(() => {
        try {
            const raw = localStorage.getItem('contacts');
            if (!raw) return initialContacts;
            const parsed = JSON.parse(raw) as Contact[];
            return Array.isArray(parsed) ? parsed : initialContacts;
        } catch (e) {
            console.warn('Failed to parse contacts from localStorage, using defaults.', e);
            return initialContacts;
        }
    });
    const [currentPage, setCurrentPage] = useState(1);
    const contactsPerPage = 5;

    const addContact = (name: string, phone: string): boolean => {
        const trimmedName = name.trim();
        const trimmedPhone = phone.trim();
        if (!trimmedName || !trimmedPhone) return false;
        // unique phone
        if (contacts.some((c) => c.phone === trimmedPhone)) return false;

        const newContact: Contact = {
            id: Date.now(),
            name: trimmedName,
            phone: trimmedPhone,
        };
        setContacts([...contacts, newContact]);
        return true;
    };

    const editContact = (id: number, name: string, phone: string): boolean => {
        const trimmedName = name.trim();
        const trimmedPhone = phone.trim();
        if (!trimmedName || !trimmedPhone) return false;
        // unique phone excluding current id
        if (contacts.some((c) => c.phone === trimmedPhone && c.id !== id)) return false;

        setContacts(
            contacts.map((c) => (c.id === id ? { ...c, name: trimmedName, phone: trimmedPhone } : c))
        );
        return true;
    };

    // deleteContact removed — use confirmation flow (handleConfirmDelete) instead

    // confirmation modal state
    const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleDeleteRequest = (id: number) => {
        setPendingDeleteId(id);
        setIsModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (pendingDeleteId != null) {
            setContacts((prev) => prev.filter((c) => c.id !== pendingDeleteId));
        }
        setPendingDeleteId(null);
        setIsModalOpen(false);
    };

    const handleCancelDelete = () => {
        setPendingDeleteId(null);
        setIsModalOpen(false);
    };

    // save contacts to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem('contacts', JSON.stringify(contacts));
        } catch (e) {
            console.warn('Failed to save contacts to localStorage', e);
        }
    }, [contacts]);

    // Pagination logic
    const indexOfLastContact = currentPage * contactsPerPage;
    const indexOfFirstContact = indexOfLastContact - contactsPerPage;
    const currentContacts = contacts.slice(indexOfFirstContact, indexOfLastContact);
    const totalPages = Math.ceil(contacts.length / contactsPerPage);

    return (
        <div style={{ maxWidth: 800, margin: '30px auto', background: '#f8f9fa', padding: 20, borderRadius: 10 }}>
            <div style={{ background: '#388e3c', color: '#fff', padding: 20, borderRadius: 8, marginBottom: 20, display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: 28, marginRight: 10 }}><i className="fa fa-address-book" /></span>
                <span style={{ fontSize: 28, fontWeight: 600 }}>Quản Lý Liên Hệ</span>
            </div>
            <ContactForm onAdd={addContact} />
            <ContactList contacts={currentContacts} onEdit={editContact} onDeleteRequest={handleDeleteRequest} />
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            <ConfirmModal visible={isModalOpen} onConfirm={handleConfirmDelete} onCancel={handleCancelDelete} />
        </div>
    );
};

export default ContactManager;
