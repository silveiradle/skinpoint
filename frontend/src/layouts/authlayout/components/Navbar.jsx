import React, { useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import NavUserButton from './NavUserButton';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <div className="w-full h-[64px] flex flex-row justify-between items-center p-4">

            <span className="hidden flex-row space-x-1 text-4xl md:flex">
                <p className='text-tertiary font-bold'>SKIN</p>
                <p className='text-white'><i>POINT</i></p>
            </span>

            <p className='text-white md:hidden'>MENU</p>

            <div className="flex flex-row lg:space-x-6 xl:space-x-12 items-center text-white">

                <Link
                    to='/trade'
                    className='hover:bg-gray-800 px-4 py-2 duration-300'
                >
                    Trocar
                </Link>

                <Link
                    to='/market'
                    className='hover:bg-gray-800 px-4 py-2 duration-300'
                >
                    Mercado
                </Link>

                <button className='hover:bg-gray-800 px-4 py-2 duration-300'>
                    FAQ
                </button>
            </div>

            <div className="flex flex-row items-center space-x-4">

                <span className='hidden lg:flex items-center space-x-2 tracking-wider text-lg flex-row'>
                    <b className='text-white'>R$</b> <p className='text-tertiary'>12.201,19</p>
                </span>

                <NavUserButton user={user} />

            </div>
        </div >
    );
}