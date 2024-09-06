import React from 'react';

export default function GuestLayout({ children }) {

    return (
        <div className="w-full min-h-screen bg-slate-900 text-white">
            {children}
        </div>
    );
};