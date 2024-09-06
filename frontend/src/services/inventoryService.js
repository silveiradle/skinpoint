export const requestInventory = async (steamid) => {
    try {
        const response = await fetch('http://localhost:3000/user/inventory', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ steamid }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`Inventory: Error ${error}`);
        throw error;
    }
};

export const sendTradeOffer = async (tradeOfferData) => {
    try {
        console.log(`Inventory: attempting to send: ${JSON.stringify(tradeOfferData)}`);

        const response = await fetch('http://localhost:3000/trade/send-offer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tradeOfferData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error sending trade offer:', error);
        throw error;
    }
};
