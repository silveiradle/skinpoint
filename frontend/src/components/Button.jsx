import React from 'react';

export default function Button({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className='px-4 py-2 bg-gradient-to-r from-tertiary to-light-green'
        >
            {children}
        </button>
    );
};