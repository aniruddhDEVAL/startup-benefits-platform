import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
let cached = (global as any).mongoose;

if (!cached) {
    cached = (global as any).mongoose = { conn: null, promise: null, mongod: null };
}

async function dbConnect() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        let connectionString = MONGO_URI;

        // In development, if no MONGO_URI is provided, start a memory server
        if (process.env.NODE_ENV === 'development' && !connectionString) {
            console.log('Starting In-Memory MongoDB for local development...');
            try {
                const { MongoMemoryServer } = await import('mongodb-memory-server');
                if (!cached.mongod) {
                    cached.mongod = await MongoMemoryServer.create();
                }
                connectionString = cached.mongod.getUri();
                console.log(`In-Memory MongoDB started at: ${connectionString}`);
            } catch (err) {
                console.error('Failed to start MongoMemoryServer:', err);
            }
        }

        if (!connectionString) {
            throw new Error('Please define the MONGO_URI environment variable inside .env.local (or check Vercel settings)');
        }

        cached.promise = mongoose.connect(connectionString, opts).then((mongoose) => {
            return mongoose;
        });
    }

    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (e) {
        cached.promise = null;
        throw e;
    }
}

export default dbConnect;
