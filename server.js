// Minimal Express server that serves the birthday website.
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

// Health check (useful for hosting platforms)
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Anything else goes to the website
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`Birthday site running at http://localhost:${PORT}`));
