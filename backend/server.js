const app = require('./app');

app.listen(process.env.BACK_PORT, () => {
    console.log(`API: Server is running on ${process.env.URL}:${process.env.BACK_PORT}`);
});
