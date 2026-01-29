const Claim = require('../models/Claim');
const Deal = require('../models/Deal');
const User = require('../models/User');

exports.createClaim = async (req, res) => {
    const { dealId } = req.body;

    try {
        const deal = await Deal.findById(dealId);
        if (!deal) {
            return res.status(404).json({ msg: 'Deal not found' });
        }

        const user = await User.findById(req.user.id);

        // Check eligibility
        if (deal.isLocked && !user.isVerified) {
            return res.status(403).json({ msg: 'User must be verified to claim this locked deal' });
        }

        // Check duplicate
        const existingClaim = await Claim.findOne({ userId: req.user.id, dealId: dealId });
        if (existingClaim) {
            return res.status(400).json({ msg: 'Deal already claimed' });
        }

        const newClaim = new Claim({
            userId: req.user.id,
            dealId: dealId,
            status: 'approved' // Auto-approve for now, or could be 'pending'
        });

        const claim = await newClaim.save();
        res.json(claim);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMyClaims = async (req, res) => {
    try {
        const claims = await Claim.find({ userId: req.user.id }).populate('dealId');
        res.json(claims);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
