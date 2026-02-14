const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React app
app.use(express.static(path.join(__dirname, '../client/build')));

// API routes (for future expansion)
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Arrow a Row Guide Server is running!' });
});

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`🏹 Arrow a Row Guide Server running on port ${PORT}`);
  console.log(`Server URL: http://localhost:${PORT}`);
});
