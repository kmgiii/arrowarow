const express = require('express');
const router = express.Router();

// Future API endpoints can be added here
// Example: guide data, user comments, etc.

router.get('/test', (req, res) => {
  res.json({ message: 'API route working!' });
});

module.exports = router;
