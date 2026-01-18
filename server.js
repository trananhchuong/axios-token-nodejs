const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/login', (req, res) => {
    res.status(200).json({
        token: '1234567890',
        timeExpire: 0
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});