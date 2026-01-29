import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import { getAuthUser } from '@/lib/auth';

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const authUser = getAuthUser(req);
        if (!authUser) {
            return NextResponse.json({ msg: 'No token, authorization denied' }, { status: 401 });
        }

        const user = await User.findById(authUser.id).select('-password');
        if (!user) {
            return NextResponse.json({ msg: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(user);
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ msg: 'Server error' }, { status: 500 });
    }
}
