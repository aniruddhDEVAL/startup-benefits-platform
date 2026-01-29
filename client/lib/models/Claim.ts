import mongoose from 'mongoose';

const ClaimSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    dealId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Deal',
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Prevent duplicate claims
ClaimSchema.index({ userId: 1, dealId: 1 }, { unique: true });

export default mongoose.models.Claim || mongoose.model('Claim', ClaimSchema);
