const express = require('express');

const router = express.Router();

router.post('/inventory', (req, res) => {
    const { steamid } = req.body;

    if (!steamid) {
        return res.status(400).json({ error: 'Steam ID is required' });
    }

    fetch(`https://steamcommunity.com/inventory/${steamid}/730/2`)
        .then(response => response.json())
        .then(data => {
            res.json(data);
        })
        .catch(error => {
            console.error('API: Error fetching inventory:', error);
            res.status(500).json({ error: 'Failed to fetch inventory' });
        });
});

module.exports = router;
