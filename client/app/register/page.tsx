"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, ShieldCheck, CheckCircle2, Sparkles, ArrowRight, Mail, Key, Building } from 'lucide-react';

export default function Register() {
    const { register } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(email, password);
        } catch (err: any) {
            setError(err.response?.data?.msg || 'Registration failed. Try a different email.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background relative overflow-hidden py-32">
            {/* Immersive Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none opacity-50" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02]" />

            <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center relative z-10">

                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="space-y-12"
                >
                    <div className="space-y-8">
                        <Badge variant="outline" className="text-primary border-primary/30 bg-primary/10 px-6 py-2 rounded-full text-base font-black uppercase tracking-widest">
                            <Sparkles className="w-5 h-5 mr-3 inline text-primary animate-pulse" /> Network Genesis
                        </Badge>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white">
                            The New <br />
                            Standard for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-blue-400">Scale.</span>
                        </h1>
                        <p className="text-2xl text-muted-foreground leading-relaxed font-medium max-w-xl">
                            Verified founders unlock immediate leverage. <br />Join over <span className="text-white font-bold">10,000+</span> elite startups.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {[
                            { title: "Capital Efficiency", desc: "$50k+ software credits" },
                            { title: "Elite Network", desc: "Curated partner access" },
                            { title: "Rapid Growth", desc: "Instant tool activation" },
                            { title: "Total Control", desc: "Centralized perk hub" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.1 }}
                                className="space-y-2"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <span className="font-black text-xs uppercase tracking-widest text-white">{item.title}</span>
                                </div>
                                <p className="text-muted-foreground font-medium pl-9">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex items-center gap-6 pt-4 border-t border-white/5 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        <Building className="w-8 h-8" />
                        <span className="font-bold text-sm uppercase tracking-[0.2em]">Partnered with Industry Leaders</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="relative"
                >
                    <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-[4rem] blur-2xl opacity-50 animate-pulse" />
                    <Card className="border-white/10 bg-card/60 backdrop-blur-3xl shadow-[0_32px_128px_rgba(0,0,0,0.6)] rounded-[3.5rem] relative overflow-hidden">
                        <div className="p-10 md:p-14 space-y-10">
                            <div className="space-y-3">
                                <h3 className="text-4xl font-black tracking-tight text-white leading-tight">Create Founder Identity</h3>
                                <p className="text-lg text-muted-foreground font-medium">Begin your verification journey.</p>
                            </div>

                            <AnimatePresence mode="wait">
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="p-5 bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold rounded-2xl text-center"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-sm font-black uppercase tracking-widest ml-1 text-muted-foreground">Professional Email</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            type="email"
                                            required
                                            placeholder="founder@company.com"
                                            className="h-16 pl-14 rounded-2xl bg-white/5 border-white/5 focus:bg-white/10 transition-all font-medium text-lg"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-black uppercase tracking-widest ml-1 text-muted-foreground">Secure Vault Key</label>
                                    <div className="relative group">
                                        <Key className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <Input
                                            type="password"
                                            required
                                            placeholder="Min. 8 characters"
                                            className="h-16 pl-14 rounded-2xl bg-white/5 border-white/5 focus:bg-white/10 transition-all font-medium text-lg"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full h-18 text-xl font-black rounded-2xl shadow-[0_20px_40px_rgba(var(--primary),0.3)] transition-all active:scale-95 mt-6"
                                    disabled={loading}
                                >
                                    {loading ? 'Initializing Genesis...' : 'Initialize Application'}
                                    {!loading && <ArrowRight className="ml-3 w-6 h-6" />}
                                </Button>
                            </form>

                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5" /></div>
                                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.3em]"><span className="bg-[#0b101b] px-4 text-muted-foreground">Already in high-growth?</span></div>
                            </div>

                            <Link href="/login" className="block text-center">
                                <Button variant="ghost" className="w-full h-14 rounded-2xl font-black text-lg hover:bg-white/5 transition-all">
                                    Sign In to Network
                                </Button>
                            </Link>

                            <p className="text-[10px] text-center text-muted-foreground leading-relaxed font-bold uppercase tracking-wider opacity-60">
                                Registration confirms compliance with decentralized <br />governance and network protocols.
                            </p>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
