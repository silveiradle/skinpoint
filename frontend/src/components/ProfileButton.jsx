import React, { useState, useEffect, useRef } from 'react';

export default function ProfileButton() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleToggle = () => {
        setIsOpen(prevState => !prevState);
    };

    // Close the dropdown if the user clicks outside of it
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Close the dropdown on Escape key press
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    return (
        <div className="flex flex-col space-y-2 relative" ref={dropdownRef}>
            <button
                onClick={handleToggle}
                aria-haspopup="true"
                aria-expanded={isOpen}
                className='bg-gray-900 text-white px-4 py-2 rounded'>
                {isOpen ? 'Close' : 'Open'}
            </button>

            {isOpen && (
                <div className="absolute top-full mt-2 flex flex-col space-y-2 bg-gray-900 text-white rounded shadow-lg z-30">
                    <button className='px-4 py-2 hover:bg-gray-700 text-left'>
                        Option 1
                    </button>
                    <button className='px-4 py-2 hover:bg-gray-700 text-left'>
                        Option 2
                    </button>
                    <button className='px-4 py-2 hover:bg-gray-700 text-left'>
                        Option 3
                    </button>
                </div>
            )}
        </div>
    );
}
