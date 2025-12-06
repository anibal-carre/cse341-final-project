const express = require('express');
const { ensureAuth } = require('../middleware/auth');
const { getDb } = require('../utils/db');

const router = express.Router();

router.get('/projects/:projectId/tasks', ensureAuth, async (req, res) => {
    const tasks = await getDb()
        .collection('tasks')
        .find({ projectId: req.params.projectId })
        .toArray();
    res.json(tasks);
});

router.post('/projects/:projectId/tasks', ensureAuth, async (req, res) => {
    const task = {
        ...req.body,
        projectId: req.params.projectId,
        createdAt: new Date()
    };
    await getDb().collection('tasks').insertOne(task);
    res.status(201).json(task);
});

router.get('/tasks/:taskId', ensureAuth, async (req, res) => {
    const task = await getDb().collection('tasks').findOne({ _id: req.params.taskId });
    res.json(task);
});

router.put('/tasks/:taskId', ensureAuth, async (req, res) => {
    await getDb().collection('tasks').updateOne(
        { _id: req.params.taskId },
        { $set: req.body }
    );
    res.json({ success: true });
});

router.delete('/tasks/:taskId', ensureAuth, async (req, res) => {
    await getDb().collection('tasks').deleteOne({ _id: req.params.taskId });
    res.json({ success: true });
});

module.exports = router;
