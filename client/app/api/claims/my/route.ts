import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Claim from '@/lib/models/Claim';
import { getAuthUser } from '@/lib/auth';
import '@/lib/models/Deal'; // Ensure Deal model is registered for populate

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const authUser = getAuthUser(req);
        if (!authUser) {
            return NextResponse.json({ msg: 'No token, authorization denied' }, { status: 401 });
        }

        const claims = await Claim.find({ userId: authUser.id }).populate('dealId');
        return NextResponse.json(claims);
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ msg: 'Server error' }, { status: 500 });
    }
}
