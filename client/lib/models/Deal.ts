import mongoose from 'mongoose';

const DealSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        index: true,
    },
    partnerName: {
        type: String,
        required: true,
    },
    eligibilityCriteria: {
        type: String,
        required: true,
    },
    isLocked: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Deal || mongoose.model('Deal', DealSchema);
