import React from 'react';
import Button from '../../../components/Button';

export default function NavUserButton({ user }) {

    const handleLogin = () => {
        window.location.href = 'http://localhost:3000/auth/steam';
    }

    return (
        <button className="p-[1px] bg-gradient-to-r from-tertiary to-light-green">
            {user ? (
                <div className="w-full flex flex-row items-center space-x-3 bg-primary hover:bg-transparent text-white p-1 lg:px-4 lg:py-1">
                    <img
                        className='h-8 w-8 rounded-full'
                        src="https://avatars.steamstatic.com/bf095ebe002cbc3a0c7c8e76f47bbea8be7b6217.jpg" alt="user-avatar" />

                    <p className='hidden lg:block'> {user._json.personaname} </p>
                </div>
            ) :
                <Button onClick={handleLogin} >
                    Acessar com <b>STEAM</b>
                </Button>
            }
        </button>
    );
};