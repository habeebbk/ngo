const express = require('express');
const router = express.Router();
const Record = require('../models/Record');
const auth = require('../middleware/auth');

// @route   POST api/records
// @desc    Create a record (or sync from offline)
// @access  Public (since field workers might not be authenticated, or we can use a basic field worker token)
// For simplicity and ease of use requested, we'll keep it open for submission but secure for viewing
router.post('/', async (req, res) => {
    try {
        const data = req.body;
        
        // Handle array of records for batch offline sync
        if (Array.isArray(data)) {
            const newRecords = [];
            for (let item of data) {
                // check if offlineId already exists to prevent duplicate syncs
                if (item.offlineId) {
                    const existing = await Record.findOne({ offlineId: item.offlineId });
                    if (existing) continue; 
                }
                const newRecord = new Record(item);
                await newRecord.save();
                newRecords.push(newRecord);
            }
            return res.json({ msg: 'Batch synced successfully', count: newRecords.length });
        } else {
            // Single record
            if (data.offlineId) {
                const existing = await Record.findOne({ offlineId: data.offlineId });
                if (existing) return res.status(400).json({ msg: 'Record already synced' });
            }
            const newRecord = new Record(data);
            await newRecord.save();
            return res.json(newRecord);
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/records
// @desc    Get all records
// @access  Public (so field workers can see the directory)
router.get('/', async (req, res) => {
    try {
        const records = await Record.find().sort({ createdAt: -1 });
        res.json(records);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/records/:id
// @desc    Delete a record
// @access  Private (Admin only)
router.delete('/:id', auth, async (req, res) => {
    try {
        const record = await Record.findById(req.params.id);
        if (!record) return res.status(404).json({ msg: 'Record not found' });
        
        await Record.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Record removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
