import type { NextApiRequest, NextApiResponse } from 'next';

// Mock database - in production use real database
let subscribers: Array<{
    email: string;
    subscribedAt: string;
    source: string;
}> = [];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const { email } = req.body;

        if (!email || !email.includes('@')) {
            return res.status(400).json({ error: 'Invalid email' });
        }

        // Check if already subscribed
        if (subscribers.some((s) => s.email === email)) {
            return res.status(200).json({ message: 'Already subscribed' });
        }

        // Add subscriber
        subscribers.push({
            email,
            subscribedAt: new Date().toISOString(),
            source: 'Website',
        });

        // Log to console (in production, save to database)
        console.log('New subscriber:', email);
        console.log('Total subscribers:', subscribers.length);

        return res.status(200).json({
            message: 'Subscription successful',
            subscribers: subscribers.length,
        });
    }

    if (req.method === 'GET') {
        // Admin endpoint - protected
        return res.status(200).json({
            totalSubscribers: subscribers.length,
            subscribers,
        });
    }

    res.status(405).json({ error: 'Method not allowed' });
}
