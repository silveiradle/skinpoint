; import ItemsComponent from '../components/Item/ItemsComponent';
import { useAuth } from '../context/AuthContext';
import { useInventory } from '../hooks/useInventory';
import AuthLayout from '../layouts/authlayout/AuthLayout';
import React, { useEffect, useState } from 'react';

export default function MarketPage() {
    const { user } = useAuth();
    const userInventory = useInventory(user._json.steamid);
    const [sellCart, addToSellCart] = useState([]);

    const handleAddToCart = (item) => {
        //! Necessário para enviar proposta
        // assetid
        // valor
        // itemdata

        addToSellCart(prevSellCart => [...prevSellCart, item]);
        console.log(`SellCart: ${sellCart.length}`);
    }

    function handleRemoveFromCart(item) {
        const itemIndex = sellCart.findIndex(cartItem => cartItem === item);

        if (itemIndex !== -1) {
            addToSellCart(prevSellCart => prevSellCart.filter((_, index) => index !== itemIndex));
        } else {
            return null;
        }
    }

    return (
        <AuthLayout>
            <div className="min-h-screen grid grid-cols-12 gap-1">

                <div className="col-span-12 lg:col-span-9 bg-body p-2 flex flex-col">

                    <span className='text-gray-500 pb-4 flex flex-row space-x-2'>
                        <p>Inventário de</p>
                        <p className='text-tertiary tracking-wide font-semibold'>{user._json.personaname}</p>
                        <p>({userInventory.length} items)</p>
                    </span>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-1">
                        {
                            userInventory && userInventory.map(item => <ItemsComponent key={item.assetid} item={item} callBack={() => handleAddToCart(item)} />)
                        }
                    </div>

                </div>

                <div className="hidden md:col-span-3 bg-body p-2 md:flex flex-col space-y-1 overflow-y-scroll max-h-screen">
                    <p className='text-gray-500 border-b-[2px] border-primary p-2'>
                        Meus itens
                    </p>

                    {
                        sellCart.length > 0 && sellCart.map((itemToSell, index) => (
                            <CartItem key={index} item={itemToSell} callBack={() => handleRemoveFromCart(itemToSell)} />
                        ))
                    }
                </div>

            </div>
        </AuthLayout>
    );
};

export function CartItem({ item, callBack }) {
    const baseUrl = "https://community.cloudflare.steamstatic.com/economy/image/";

    function getDamageName(item) {
        const damageName = item.market_name.match(/\(([^)]+)\)/);

        if (!damageName) return null;

        return damageName;
    }

    return (
        <button
            onClick={callBack}
            className="w-full bg-primary flex flex-col text-white hover:border-[1px] border-danger">

            <div className="flex flex-row p-2 items-start">

                <img className='h-[100px] m-2' src={`${baseUrl}/${item.icon_url}`} />

                <span className="flex flex-col items-start space-y-2 mx-2">
                    <p className='font-semibold text-xl text-start' style={{ color: `#${item.name_color}` }}>{item.name}</p>
                    <p className='text-gray-500'>{getDamageName(item)}</p>
                </span>

            </div>

            <div className="w-full flex flex-row items-center justify-between p-2">
                <div className="flex flex-col text-start">
                    <p className='text-sm text-gray-700'>
                        Preço de venda
                    </p>
                    <input
                        placeholder='Valor do item'
                        className='bg-body p-1'
                    />
                </div>

                <div className="flex flex-col text-start">
                    <p className='text-sm text-gray-700'>
                        Lucro final
                    </p>
                    <input
                        placeholder='Valor c/ taxa'
                        className='bg-body p-1'
                    />
                </div>
            </div>
        </button>
    );
}