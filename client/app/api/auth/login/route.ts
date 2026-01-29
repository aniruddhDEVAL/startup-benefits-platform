import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ msg: 'Invalid Credentials' }, { status: 400 });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json({ msg: 'Invalid Credentials' }, { status: 400 });
        }

        const token = signToken({ user: { id: user.id } });

        return NextResponse.json({
            token,
            user: { id: user.id, email: user.email, isVerified: user.isVerified }
        });
    } catch (err: any) {
        console.error('API Error (Login):', err);
        return NextResponse.json({ msg: 'Server error', error: err.message }, { status: 500 });
    }
}
