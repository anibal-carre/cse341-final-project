const express = require('express');
const { ensureAuth } = require('../middleware/auth');
const { getDb } = require('../utils/db');

const router = express.Router();

router.get('/', ensureAuth, async (req, res) => {
    const projects = await getDb().collection('projects').find().toArray();
    res.json(projects);
});

router.post('/', ensureAuth, async (req, res) => {
    const project = {
        ...req.body,
        ownerId: req.user._id,
        createdAt: new Date()
    };
    await getDb().collection('projects').insertOne(project);
    res.status(201).json(project);
});

router.get('/:id', ensureAuth, async (req, res) => {
    const project = await getDb().collection('projects').findOne({ _id: req.params.id });
    res.json(project);
});

router.put('/:id', ensureAuth, async (req, res) => {
    await getDb().collection('projects').updateOne(
        { _id: req.params.id },
        { $set: req.body }
    );
    res.json({ success: true });
});

router.delete('/:id', ensureAuth, async (req, res) => {
    await getDb().collection('projects').deleteOne({ _id: req.params.id });
    res.json({ success: true });
});

module.exports = router;
