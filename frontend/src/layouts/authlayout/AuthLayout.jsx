import React from 'react';
import Navbar from '../authlayout/components/Navbar'
import Footer from './components/Footer';

export default function AuthLayout({ children }) {

    return (
        <div className="w-full min-h-screen bg-primary">

            <Navbar />

            <div className="p-1">
                {children}
            </div>

        </div >
    );
};