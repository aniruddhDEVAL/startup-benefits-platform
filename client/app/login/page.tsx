"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, ArrowRight, Key, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Login() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.response?.data?.msg || 'Invalid credentials or connection error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background relative overflow-hidden py-20">
            {/* Immersive Background */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] opacity-20 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] opacity-20 animate-pulse" style={{ animationDelay: '3s' }} />
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full max-w-lg relative z-10"
            >
                <div className="flex flex-col items-center mb-10">
                    <motion.div
                        initial={{ rotate: -10 }}
                        animate={{ rotate: 0 }}
                        className="w-16 h-16 bg-gradient-to-br from-primary to-purple-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-primary/30 mb-6 group cursor-pointer"
                    >
                        <Rocket className="text-white w-8 h-8 group-hover:scale-110 transition-transform" />
                    </motion.div>
                    <Badge variant="secondary" className="mb-4 px-4 py-1.5 rounded-full bg-white/5 border-white/10 text-primary font-black text-[10px] uppercase tracking-widest">
                        Security Portal
                    </Badge>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">Welcome Back</h2>
                    <p className="text-muted-foreground mt-3 font-medium text-lg">Access your startup&apos;s premium asset vault.</p>
                </div>

                <Card className="border-white/10 bg-card/40 backdrop-blur-2xl shadow-[0_32px_64px_rgba(0,0,0,0.5)] rounded-[3rem] overflow-hidden">
                    <CardContent className="p-10 md:p-14 space-y-8">
                        {error && (
                            <motion.div
                                initial={{ y: -10, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-bold rounded-2xl text-center"
                            >
                                {error}
                            </motion.div>
                        )}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-sm font-black uppercase tracking-widest ml-1 text-muted-foreground">Work Identity</label>
                                <div className="relative group">
                                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                    <Input
                                        type="email"
                                        required
                                        placeholder="founder@company.com"
                                        className="h-14 pl-14 rounded-2xl bg-white/5 border-white/5 focus:bg-white/10 transition-all font-medium text-lg"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center ml-1">
                                    <label className="text-sm font-black uppercase tracking-widest text-muted-foreground">Vault Key</label>
                                    <a href="#" className="text-xs font-black text-primary hover:text-primary/80 uppercase tracking-widest transition-colors">Recover?</a>
                                </div>
                                <div className="relative group">
                                    <Key className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                    <Input
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="h-14 pl-14 rounded-2xl bg-white/5 border-white/5 focus:bg-white/10 transition-all font-medium text-lg"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full h-16 text-xl font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all active:scale-95 mt-4"
                                disabled={loading}
                            >
                                {loading ? 'Authenticating...' : 'Establish Connection'}
                                {!loading && <ArrowRight className="ml-3 w-6 h-6" />}
                            </Button>
                        </form>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5" /></div>
                            <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.3em]"><span className="bg-[#0b101b] px-4 text-muted-foreground">Or Discovery Mode</span></div>
                        </div>

                        <Link href="/register" className="block">
                            <Button variant="secondary" className="w-full h-14 rounded-2xl border-white/5 hover:bg-white/5 font-bold text-lg transition-all">
                                Create New Founder Identity
                            </Button>
                        </Link>
                    </CardContent>
                </Card>

                <div className="mt-10 flex flex-col items-center gap-6">
                    <p className="text-center text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center justify-center gap-2 opacity-60">
                        <ShieldCheck className="w-4 h-4 text-primary" /> End-to-end encrypted session
                    </p>
                    <div className="flex items-center gap-8 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                        <div className="font-black text-xs tracking-widest uppercase">Certified SaaS Provider</div>
                        <div className="font-black text-xs tracking-widest uppercase">Safe Connect</div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
