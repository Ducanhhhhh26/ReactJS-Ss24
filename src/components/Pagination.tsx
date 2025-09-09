import React from 'react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null;
    return (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{ padding: '6px 12px', borderRadius: 4, border: '1px solid #ccc', background: '#fff', fontWeight: 600 }}
            >
                {'<'}
            </button>
            <span style={{ padding: '6px 12px', fontWeight: 600 }}>{currentPage}</span>
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{ padding: '6px 12px', borderRadius: 4, border: '1px solid #ccc', background: '#fff', fontWeight: 600 }}
            >
                {'>'}
            </button>
        </div>
    );
};

export default Pagination;
