import React from 'react';

function InventoryItem({ item }) {
    const {
        assetid,
        classid,
        name,
        market_name,
        name_color,
        type,
        descriptions,
        tradable,
        marketable,
        tags,
        icon_url,
    } = item;

    const imageUrl = `https://community.cloudflare.steamstatic.com/economy/image/${icon_url}`;

    function getItemDamage(text) {
        if (text.includes('Exterior')) {
            return text.replace('Exterior: ', '').trim();
        }
    }

    return (
        <div className='flex flex-col items-center justify-between space-y-2 w-[230px] h-[350px] bg-slate-800 m-2 p-4 rounded-md hover:scale-110 transform duration-300'>
            <h2 style={{ color: `#${name_color}` }} className="text-red-500">{name}</h2>
            <img src={imageUrl} alt={market_name} />

            <p>
                {getItemDamage(item.descriptions[0].value)}
            </p>


            <hr />

            <button
                onClick={() => { console.log(`ITEM DATA: ${JSON.stringify(item)}`) }}
                className='px-4 py-2 w-full bg-green-600 rounded-md'>Vender já</button>

        </div>
    );
}

export default InventoryItem;