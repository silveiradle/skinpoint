const express = require('express');
const passport = require('passport');

const router = express.Router();

router.get('/steam', passport.authenticate('steam'));

router.get('/steam/return',
    passport.authenticate('steam', { failureRedirect: '/' }),
    (req, res) => {
        console.log(`API: ${req.user._json.personaname} logou-se com sucesso!`);
        res.redirect(`${process.env.URL}:${process.env.FRONT_PORT}${process.env.INITIAL_ROUTE}`);
    }
);

router.get('/logout', (req, res) => {
    req.logout(() => {
        res.redirect(`${process.env.URL}:${process.env.FRONT_PORT}`);
    });
});

router.get('/user', (req, res) => {
    if (req.isAuthenticated()) {
        res.json(req.user);
    } else {
        console.log('User is not authenticated');
        res.status(401).json(null);
    }
});

module.exports = router;