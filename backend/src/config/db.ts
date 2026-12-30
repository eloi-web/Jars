import mongoose from 'mongoose';

const CONNECT_OPTS = {
    // Force IPv4 DNS — avoids SRV resolution failures on some networks/ISPs
    family: 4 as const,
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
};

export function isDbConnected(): boolean {
    return mongoose.connection.readyState === 1;
}

export async function connectDB(): Promise<void> {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('MONGO_URI is not defined in environment variables');

    try {
        await mongoose.connect(uri, CONNECT_OPTS);
        console.log('[db] MongoDB connected');
    } catch (err: any) {
        console.error('[db] Connection failed:', err.message);
        if (err.cause) console.error('[db] Cause:', err.cause);
        throw err;
    }
}

/** Keep retrying so a slow Atlas/DNS blip does not take the whole process down. */
export async function connectWithRetry(): Promise<void> {
    if (!process.env.MONGO_URI) {
        console.error('[db] MONGO_URI is not defined in environment variables');
        return;
    }

    let delayMs = 1000;
    const maxDelayMs = 30_000;

    while (!isDbConnected()) {
        try {
            await connectDB();
            return;
        } catch {
            console.error(`[db] retrying in ${delayMs}ms`);
            await new Promise((resolve) => setTimeout(resolve, delayMs));
            delayMs = Math.min(delayMs * 2, maxDelayMs);
        }
    }
}
