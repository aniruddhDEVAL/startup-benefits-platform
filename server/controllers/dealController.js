const Deal = require('../models/Deal');

exports.getAllDeals = async (req, res) => {
    try {
        const deals = await Deal.find().sort({ createdAt: -1 });
        res.json(deals);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getDealById = async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);
        if (!deal) {
            return res.status(404).json({ msg: 'Deal not found' });
        }
        res.json(deal);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Deal not found' });
        }
        res.status(500).send('Server Error');
    }
};

exports.createDeal = async (req, res) => {
    // For admin or seeding purposes
    const { title, description, category, partnerName, eligibilityCriteria, isLocked } = req.body;
    try {
        const newDeal = new Deal({
            title, description, category, partnerName, eligibilityCriteria, isLocked
        });
        const deal = await newDeal.save();
        res.json(deal);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
