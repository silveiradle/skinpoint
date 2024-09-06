const express = require('express');
const TradeOfferManager = require('steam-tradeoffer-manager');
const SteamCommunity = require('steamcommunity');
const SteamUser = require('steam-user');
const prompt = require('prompt-sync')();

const router = express.Router();

const client = new SteamUser();
const manager = new TradeOfferManager({
    "steam": client,
    "domain": "example.com",
    "language": "en"
});
const community = new SteamCommunity();

let isLoggedIn = false;

const logOnOptions = {
    accountName: 'sonthar',
    password: 'senha',
};

// Log in to Steam
client.logOn(logOnOptions);

client.on('loggedOn', () => {
    console.log(`TradeRoutes: Logged into Steam as ${client.steamID.getSteam3RenderedID()}`);
    client.setPersona(SteamUser.EPersonaState.Online);
    client.gamesPlayed(440);
    isLoggedIn = true;
});

client.on('webSession', (sessionID, cookies) => {
    manager.setCookies(cookies);
    community.setCookies(cookies);
    console.log('TradeRoutes: Web session established.');
    console.log('TradeRoutes: Successfully initialized.');
});

client.on('steamGuard', (domain, callback) => {
    console.log(`TradeRoutes: Steam Guard code required for domain: ${domain}`);
    const code = prompt('TradeRoutes: Enter the Steam Guard code: ');

    if (code) {
        callback(code);
    } else {
        console.error("TradeRoutes: Failed to enter Steam Guard code. Please try again.");
    }
});

client.on('error', (err) => {
    console.error(`TradeRoutes: An error occurred: ${err.message}`);
    isLoggedIn = false;
});

// Define the API route for sending a trade offer
router.post('/send-offer', (req, res) => {
    console.log('TradeRoutes: Received request to send trade offer...');
    console.log(`TradeRoutes: Request body: ${JSON.stringify(req.body)}`);

    if (!isLoggedIn) {
        console.error("TradeRoutes: Bot is not logged in.");
        return res.status(403).json({ message: "TradeRoutes: Bot is not logged in." });
    }

    const { partnerSteamID, assetid, appid, contextid } = req.body;

    if (!partnerSteamID || !assetid || !appid || !contextid) {
        console.error("TradeRoutes: Missing required fields.");
        return res.status(400).json({ message: "TradeRoutes: Missing required fields." });
    }

    console.log(`TradeRoutes: Creating trade offer with: ${assetid}`);

    const tradeOffer = manager.createOffer(partnerSteamID);

    tradeOffer.addMyItem({
        assetid: assetid,
        appid: appid,
        contextid: contextid
    });

    tradeOffer.send((err, status) => {
        if (err) {
            console.error(`TradeRoutes: Failed to send trade offer: ${err.message}`);
            console.error("TradeRoutes: Full error details:", err);  // Log the full error object
            return res.status(500).json({ message: `TradeRoutes: Failed to send trade offer: ${err.message}` });
        } else {
            console.log(`TradeRoutes: Trade offer sent successfully with status: ${status}`);
            return res.status(200).json({ message: `TradeRoutes: Trade offer sent successfully with status: ${status}` });
        }
    });
});

module.exports = router;