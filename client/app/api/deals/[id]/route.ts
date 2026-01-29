import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Deal from '@/lib/models/Deal';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await dbConnect();
        const deal = await Deal.findById(id);
        if (!deal) {
            return NextResponse.json({ msg: 'Deal not found' }, { status: 404 });
        }
        return NextResponse.json(deal);
    } catch (err: any) {
        console.error(`API Error (GET /deals/${req.url.split('/').pop()}):`, err);
        if (err.kind === 'ObjectId') {
            return NextResponse.json({ msg: 'Deal not found' }, { status: 404 });
        }
        return NextResponse.json({ msg: 'Server error', error: err.message }, { status: 500 });
    }
}
