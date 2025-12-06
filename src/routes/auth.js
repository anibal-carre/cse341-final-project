const express = require('express');
const passport = require('passport');

const router = express.Router();

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get(
    '/google/callback',
    passport.authenticate('google', { failureRedirect: '/' }),
    (req, res) => res.json({ success: true })
);

router.post('/logout', (req, res) => {
    req.logout(() => { });
    res.json({ success: true });
});

module.exports = router;
