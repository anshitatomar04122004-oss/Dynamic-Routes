const express = require('express');

const app = express();

// Dynamic route using route parameter and query parameter
app.get('/welcome/:username', (req, res) => {

    const username = req.params.username;
    const role = req.query.role;

    res.send(`Welcome ${username}, your role is ${role}`);

});

// Default welcome route
app.get('/welcome', (req, res) => {
    res.send('Welcome to my Express Server');
});

// Start server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});