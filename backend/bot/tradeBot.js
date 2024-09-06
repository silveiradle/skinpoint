const SteamUser = require('steam-user');
const TradeOfferManager = require('steam-tradeoffer-manager');
const SteamCommunity = require('steamcommunity');
const prompt = require('prompt-sync')();
require('dotenv').config();

const client = new SteamUser();
const manager = new TradeOfferManager({
    "steam": client,
    "domain": "example.com", // Your domain here
    "language": "en"
});

const community = new SteamCommunity();

const logOnOptions = {
    accountName: 'skinpointbot1',
    password: 'tradeBOT@24',
};

client.logOn(logOnOptions);

client.on('loggedOn', () => {
    console.log(`Logged into Steam as ${client.steamID.getSteam3RenderedID()}`);
    client.setPersona(SteamUser.EPersonaState.Online);
    client.gamesPlayed(440); // Replace 440 with the AppID of the game you want the bot to appear as playing
});

client.on('webSession', (sessionID, cookies) => {
    manager.setCookies(cookies);
    community.setCookies(cookies);
    console.log('Web session established.');
});

client.on('steamGuard', (domain, callback) => {
    console.log(`Steam Guard code required for domain: ${domain}`);
    const code = prompt('Enter the Steam Guard code from your email or mobile app: ');
    
    if (code) {
        callback(code);
    } else {
        console.error("Failed to enter Steam Guard code. Please try again.");
    }
});

manager.on('newOffer', (offer) => {
    if (offer.isGlitched() || offer.state === TradeOfferManager.ETradeOfferState.InvalidItems) {
        console.log(`Offer #${offer.id} is glitched, declining.`);
        offer.decline();
    } else {
        console.log(`New offer #${offer.id} from ${offer.partner.getSteam3RenderedID()}`);
        // Automatically accept all trade offers
        offer.accept((err) => {
            if (err) {
                console.log(`Unable to accept offer #${offer.id}: ${err.message}`);
            } else {
                console.log(`Accepted offer #${offer.id}`);
            }
        });
    }
});

client.on('error', (err) => {
    console.error(`An error occurred: ${err.message}`);
});

