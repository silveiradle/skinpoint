const express = require('express');
const passport = require('./config/passport');
const sessionMiddleware = require('./middlewares/sessionMiddleware');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
// const tradeRoutes = require('./routes/tradeRoutes');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: `${process.env.URL}:${process.env.FRONT_PORT}`, // 'http://localhost:5173'
    credentials: true,
}));

app.use(sessionMiddleware);

app.use(passport.initialize());
app.use(passport.session());

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
//app.use('/trade', tradeRoutes);

module.exports = app;