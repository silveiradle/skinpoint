import React from 'react';

export default function Stickers ({ stickerData }) {
    const imgUrls = [];
    const regex = /<img[^>]+src="([^">]+)"/g;
    let match;

    while ((match = regex.exec(stickerData)) !== null) {
        imgUrls.push(match[1]);
    }

    if (imgUrls.length === 0) return null;

    return (
        <div className="flex flex-row gap-2 items-start justify-start absolute bottom-12">
            {imgUrls.map((url, index) => (
                <img
                    key={index}
                    src={url}
                    className="w-[24px]"
                    alt={`Sticker ${index + 1}`}
                />
            ))}
        </div>
    );
}