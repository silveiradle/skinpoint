import React from 'react';
import Stickers from './components/Stickers';

export default function ItemsComponent({ item, callBack }) {
    const baseUrl = "https://community.cloudflare.steamstatic.com/economy/image/";

    const stickerDescription = item.descriptions.find(desc => desc.value.includes('<img'));

    return (
        <button
            onClick={callBack}
            className=" bg-primary p-2 flex flex-col items-center justify-between relative hover:border-[1px] hover:z-10 border-tertiary">
            <p className="text-white text-sm" style={{ color: `#${item.name_color}` }}>
                {item.name}
            </p>

            <div className="relative h-full">
                <div className="h-full w-full bg-gradient-to-t from-primary to-transparent absolute"></div>
                <img className='h-[100px]' src={`${baseUrl}/${item.icon_url}`} alt={item.name} />
            </div>



            {stickerDescription && (
                <Stickers stickerData={stickerDescription.value} />
            )}

            <p className='text-tertiary font-semibold tracking-wider'>R$ 19,90</p>
        </button>
    );
}