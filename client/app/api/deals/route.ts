import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Deal from '@/lib/models/Deal';

export async function GET() {
    try {
        await dbConnect();
        const deals = await Deal.find().sort({ createdAt: -1 });
        return NextResponse.json(deals);
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ msg: 'Server error' }, { status: 500 });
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
        console.error(err);
        return NextResponse.json({ msg: 'Server error' }, { status: 500 });
    }
}
