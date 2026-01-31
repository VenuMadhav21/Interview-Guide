const router = require('express').Router();
const Interview = require('../models/Interview');

// Save Interview Result
router.post('/', async (req, res) => {
    try {
        const newInterview = new Interview(req.body);
        const savedInterview = await newInterview.save();
        res.status(200).json(savedInterview);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Get User Interviews (History)
router.get('/:userId', async (req, res) => {
    try {
        const interviews = await Interview.find({ userId: req.params.userId });
        res.status(200).json(interviews);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
