import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Deal from '@/lib/models/Deal';

const initialDeals = [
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

export async function GET() {
    try {
        await dbConnect();

        let deals = await Deal.find().sort({ createdAt: -1 });

        // Auto-seed in development if database is empty
        if (deals.length === 0 && process.env.NODE_ENV === 'development') {
            console.log('Database empty, auto-seeding initial deals...');
            await Deal.insertMany(initialDeals);
            deals = await Deal.find().sort({ createdAt: -1 });
        }

        return NextResponse.json(deals);
    } catch (err: any) {
        console.error('API Error (GET /deals):', err);
        return NextResponse.json({
            msg: 'Server error',
            error: err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();
        const newDeal = new Deal(body);
        const deal = await newDeal.save();
        return NextResponse.json(deal);
    } catch (err: any) {
        console.error('API Error (POST /deals):', err);
        return NextResponse.json({ msg: 'Server error', error: err.message }, { status: 500 });
    }
}
