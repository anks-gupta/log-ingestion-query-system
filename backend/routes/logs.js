const express = require('express');
const router = express.Router();
const { createLog, getLogs } = require('../controllers/logController');

// The route handlers will be wired in server.js where 'io' is available for POST
router.get('/', getLogs);

// For POST we export a placeholder; server.js will handle POST directly so io is available
router.post('/logs', async (req, res) => {
  return createLog(req, res);
});

module.exports = router;
