import React from 'react';

interface ConfirmModalProps {
    title?: string;
    message?: string;
    visible: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ title = 'Xác nhận', message = 'Bạn có chắc chắn muốn xóa?', visible, onConfirm, onCancel }) => {
    if (!visible) return null;

    return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
            <div style={{ background: '#fff', padding: 20, borderRadius: 8, width: 360, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                <h3 style={{ marginTop: 0 }}>{title}</h3>
                <p>{message}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button onClick={onCancel} style={{ background: '#eee', border: 'none', padding: '8px 12px', borderRadius: 4 }}>Hủy</button>
                    <button onClick={onConfirm} style={{ background: '#d32f2f', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: 4 }}>Xóa</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
