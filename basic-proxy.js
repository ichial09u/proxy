const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000; // Uses the host's port if available

// Serve static files (index.html, CSS, JS, etc.)
app.use(express.static(path.join(__dirname)));

// Serve index.html for root route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;

    if (!targetUrl) {
        return res.send("Please provide a URL: ?url=https://google.com");
    }

    try {
        // Fetch the website data
        const response = await axios.get(targetUrl);
        // Send the HTML back to the user's browser
        res.send(response.data); 
    } catch (error) {
        res.status(500).send("Error fetching the website.");
    }
});

app.listen(PORT, () => {
    console.log(`Galaxy Proxy is active on port ${PORT}`);
});
