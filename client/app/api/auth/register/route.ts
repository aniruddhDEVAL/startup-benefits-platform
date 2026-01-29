import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        let user = await User.findOne({ email });
        if (user) {
            return NextResponse.json({ msg: 'User already exists' }, { status: 400 });
        }

        user = new User({
            email,
            password,
            isVerified: false
        });

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const token = signToken({ user: { id: user.id } });

        return NextResponse.json({
            token,
            user: { id: user.id, email: user.email, isVerified: user.isVerified }
        });
    } catch (err: any) {
        console.error('API Error (Register):', err);
        return NextResponse.json({ msg: 'Server error', error: err.message }, { status: 500 });
    }
}
