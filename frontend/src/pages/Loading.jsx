import React from 'react';

export default function LoadingPage() {

    return (
        <div className="w-full min-h-screen bg-primary flex flex-col items-center justify-center">
            <div className="flex flex-col space-y-4 items-center animate-bounce">

                <span className="hidden flex-row space-x-1 text-2xl md:flex">
                    <p className='text-tertiary font-bold text-7xl'>SKIN</p>
                    <p className='text-white text-7xl'><i>POINT</i></p>
                </span>

                <p className='text-gray-500 text-2xl'>Carregando...</p>

            </div>
        </div>
    );
}