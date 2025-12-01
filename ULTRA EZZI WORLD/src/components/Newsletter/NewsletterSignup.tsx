'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function NewsletterSignup() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            // Mock API call - in production, send to your backend
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                setStatus('success');
                setMessage('✅ Thanks for subscribing! Check your email.');
                setEmail('');
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setMessage('❌ Something went wrong. Please try again.');
            }
        } catch (error) {
            setStatus('error');
            setMessage('❌ Failed to subscribe. Please try again.');
        }
    };

    return (
        <motion.div
            className="glass p-8 rounded-lg border border-primary/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <h3 className="text-2xl font-bold mb-4 text-center">
                Join Our <span className="text-primary">Community</span>
            </h3>
            <p className="text-text-secondary text-center mb-6">
                Get early access updates, exclusive rewards, and gaming tips.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={status === 'success'}
                        className="flex-1 px-4 py-3 rounded-lg glass border border-primary/20 text-white placeholder-text-muted focus:outline-none focus:border-primary disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={status !== 'idle'}
                        className="px-6 py-3 bg-primary text-black rounded-lg font-bold hover:scale-105 transition-transform disabled:opacity-50"
                    >
                        {status === 'loading' ? '⏳' : status === 'success' ? '✅' : '📧'} Subscribe
                    </button>
                </div>

                {message && (
                    <motion.p
                        className={`text-sm text-center ${status === 'success' ? 'text-success' : 'text-error'
                            }`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        {message}
                    </motion.p>
                )}
            </form>
        </motion.div>
    );
}
