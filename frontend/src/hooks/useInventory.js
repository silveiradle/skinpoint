import { useState, useEffect } from 'react';
import { requestInventory } from '../services/inventoryService';

export const useInventory = (steamid) => {
    const [userInventory, setUserInventory] = useState([]);

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const data = await requestInventory(steamid);

                const mergedData = data.assets.map(asset => {
                    const matchingData = data.descriptions.find(desc => desc.classid === asset.classid);
                    return matchingData ? { ...asset, ...matchingData } : asset;
                });

                setUserInventory(mergedData);
            } catch (error) {
                console.error("Error fetching inventory:", error);
            }
        };

        fetchInventory();
    }, [steamid]);

    return userInventory;
};