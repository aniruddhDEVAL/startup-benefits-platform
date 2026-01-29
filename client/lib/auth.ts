import jwt from 'jsonwebtoken';
import { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export function signToken(payload: any) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '5d' });
}

export function verifyToken(token: string) {
    try {
        return jwt.verify(token, JWT_SECRET) as any;
    } catch (err) {
        return null;
    }
}

export function getAuthUser(req: NextRequest) {
    const authHeader = req.headers.get('Authorization');
    let token = '';

    if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.split(' ')[1];
    } else {
        token = req.headers.get('x-auth-token') || '';
    }

    if (!token) return null;

    const decoded = verifyToken(token);
    return decoded ? decoded.user : null;
}
