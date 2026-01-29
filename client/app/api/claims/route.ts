import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Claim from '@/lib/models/Claim';
import Deal from '@/lib/models/Deal';
import User from '@/lib/models/User';
import { getAuthUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const authUser = getAuthUser(req);
        if (!authUser) {
            return NextResponse.json({ msg: 'No token, authorization denied' }, { status: 401 });
        }

        const { dealId } = await req.json();

        const deal = await Deal.findById(dealId);
        if (!deal) {
            return NextResponse.json({ msg: 'Deal not found' }, { status: 404 });
        }

        const user = await User.findById(authUser.id);
        if (!user) {
            return NextResponse.json({ msg: 'User not found' }, { status: 404 });
        }

        // Check eligibility
        if (deal.isLocked && !user.isVerified) {
            return NextResponse.json({ msg: 'User must be verified to claim this locked deal' }, { status: 403 });
        }

        // Check duplicate
        const existingClaim = await Claim.findOne({ userId: authUser.id, dealId });
        if (existingClaim) {
            return NextResponse.json({ msg: 'Deal already claimed' }, { status: 400 });
        }

        const newClaim = new Claim({
            userId: authUser.id,
            dealId,
            status: 'approved'
        });

        const claim = await newClaim.save();
        return NextResponse.json(claim);
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ msg: 'Server error' }, { status: 500 });
    }
}
