import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Deal from '@/lib/models/Deal';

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

export async function POST() {
    try {
        await dbConnect();
        await Deal.deleteMany({});
        await Deal.insertMany(deals);
        return NextResponse.json({ msg: 'Database seeded successfully' });
    } catch (err: any) {
        console.error('Seed Error:', err);
        return NextResponse.json({ msg: 'Server error during seeding', error: err.message }, { status: 500 });
    }
}
