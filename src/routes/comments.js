const express = require('express');
const { ensureAuth } = require('../middleware/auth');
const { getDb } = require('../utils/db');

const router = express.Router();

router.get('/tasks/:taskId/comments', ensureAuth, async (req, res) => {
    const comments = await getDb()
        .collection('comments')
        .find({ taskId: req.params.taskId })
        .toArray();
    res.json(comments);
});

router.post('/tasks/:taskId/comments', ensureAuth, async (req, res) => {
    const comment = {
        taskId: req.params.taskId,
        userId: req.user._id,
        message: req.body.message,
        createdAt: new Date()
    };
    await getDb().collection('comments').insertOne(comment);
    res.status(201).json(comment);
});

router.delete('/comments/:commentId', ensureAuth, async (req, res) => {
    await getDb().collection('comments').deleteOne({ _id: req.params.commentId });
    res.json({ success: true });
});

module.exports = router;
