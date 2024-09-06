const session = require('express-session');

module.exports = session({
    secret: '6b8e7f2c43a1de4e9e45f10bb7a89c6a67a8d0c5a9e1b2c3e8f3d4b5c6e7f8a9',
    resave: false, // Don't save session if unmodified
    saveUninitialized: false, // Don't create session until something is stored
    cookie: {
        secure: false, // Set to true if you're using HTTPS
        httpOnly: true, // Helps prevent XSS attacks by restricting access to cookies
        maxAge: 24 * 60 * 60 * 1000 // 1 day in milliseconds
    }
});