const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index-solution-1.html');
});

app.post('/login', (req, res) => {
    res.status(200).json({
        token: 'accessToken',
        timeExpire: new Date().getTime() + 1000 * 10, // 10 seconds
        status: 'success'
    });
});

app.post('/refreshToken', (req, res) => {
    res.status(200).json({
        token: 'refreshToken',
        timeExpire: new Date().getTime() + 1000 * 10, // 10 seconds
        status: 'success'
    });
});

app.get('/getList', (req, res) => {
    res.status(200).json({
        data: ['item1', 'item2', 'item3'],
        status: 'success'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});