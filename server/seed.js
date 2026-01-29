const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Deal = require('./models/Deal');
const User = require('./models/User'); // If we want to seed a user

dotenv.config();

const deals = [
    {
        title: 'AWS Activate',
        description: '$5,000 in AWS credits for 2 years. Access to technical support and training.',
        category: 'Cloud Infrastructure',
        partnerName: 'Amazon Web Services',
        eligibilityCriteria: 'Bootstrapped or funded startups (Series A or earlier).',
        isLocked: true,
    },
    {
        title: 'HubSpot for Startups',
        description: 'Get up to 90% off HubSpot software. Marketing, Sales, and Service Hubs included.',
        category: 'CRM & Marketing',
        partnerName: 'HubSpot',
        eligibilityCriteria: 'New customers only. Must be associated with an approved partner.',
        isLocked: false,
    },
    {
        title: 'Stripe Atlas',
        description: '50% off Stripe Atlas formation fees. Incorporate your company in Delaware easily.',
        category: 'Legal & Finance',
        partnerName: 'Stripe',
        eligibilityCriteria: 'Any founder worldwide.',
        isLocked: true,
    },
    {
        title: 'Notion Plus',
        description: '6 months free of Notion Plus with AI. Organize your work and knowledge.',
        category: 'Productivity',
        partnerName: 'Notion',
        eligibilityCriteria: 'New workspaces only.',
        isLocked: false,
    },
    {
        title: 'Intercom Early Stage',
        description: '95% off Intercom for eligible early-stage startups.',
        category: 'Customer Support',
        partnerName: 'Intercom',
        eligibilityCriteria: 'Less than 2 years old, under $1M funding.',
        isLocked: true,
    },
];

const seedData = async (uri) => {
    try {
        if (uri) {
            await mongoose.connect(uri);
            console.log('Connected to DB for Seeding');
        }

        await Deal.deleteMany({});
        console.log('Cleared Deals');

        await Deal.insertMany(deals);
        console.log('Seeded Deals');

        if (require.main === module) {
            process.exit();
        }
    } catch (err) {
        console.error(err);
        if (require.main === module) {
            process.exit(1);
        }
    }
};

if (require.main === module) {
    seedData(process.env.MONGO_URI || 'mongodb://localhost:27017/startup-benefits');
}

module.exports = { seedData, deals };
