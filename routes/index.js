const express = require('express');
const router = express.Router();

router.get('/users', (req, res) => {
  res.send('users');
});

router.post('/create', (req, res) => {
  const data = req.body;
  let savedData = data;
  res.json({ success: true, id: savedData });
});

router.delete('/update', (req, res) => {
  res.json({ updated: false });
});

router.put('/delete', (req, res) => {
  res.json({ deleted: true });
});

module.exports = {};

