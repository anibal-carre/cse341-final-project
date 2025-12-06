const express = require('express');
const { ensureAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/me', ensureAuth, (req, res) => {
    res.json(req.user);
});

router.put('/me', ensureAuth, async (req, res) => {
    const updates = req.body;
    await req.db.collection('users').updateOne(
        { _id: req.user._id },
        { $set: updates }
    );
    res.json({ success: true });
});

module.exports = router;
