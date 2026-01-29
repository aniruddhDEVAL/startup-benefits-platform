"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { CheckCircle, Clock, ShieldCheck, ShieldAlert, User, Mail, Calendar, ArrowRight, ExternalLink, Rocket, Sparkles, LayoutDashboard, Settings, Gift } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

interface Claim {
    _id: string;
    dealId: {
        _id: string;
        title: string;
        partnerName: string;
        category: string;
    };
    status: string;
    createdAt: string;
}

export default function Dashboard() {
    const { user, loading: authLoading } = useAuth();
    const [claims, setClaims] = useState<Claim[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [authLoading, user, router]);

    useEffect(() => {
        if (user) {
            const fetchClaims = async () => {
                try {
                    const res = await api.get('/claims/my');
                    setClaims(res.data);
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchClaims();
        }
    }, [user]);

    if (authLoading || loading) {
        return (
            <div className="min-h-screen bg-background relative overflow-hidden pb-32 pt-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
                        <div className="lg:col-span-8">
                            <Skeleton className="h-[280px] rounded-[3.5rem] w-full" />
                        </div>
                        <div className="lg:col-span-4">
                            <Skeleton className="h-[280px] rounded-[3.5rem] w-full" />
                        </div>
                    </div>
                    <div className="space-y-8">
                        <Skeleton className="h-14 w-1/3 rounded-2xl" />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {[1, 2, 3].map(i => (
                                <Skeleton key={i} className="h-[300px] rounded-[3rem] w-full" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background relative overflow-hidden pb-32 pt-28">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />
            <div className="absolute top-40 right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header Stats / Profile */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-8 space-y-8"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-10 md:p-14 rounded-[3.5rem] bg-white/[0.03] border border-white/5 backdrop-blur-sm relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="relative">
                                <div className="w-28 h-28 rounded-[2.5rem] bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-2xl shadow-primary/40 relative z-10">
                                    <User className="w-14 h-14 text-white" />
                                </div>
                                <div className="absolute inset-0 bg-primary rounded-[2.5rem] blur-2xl opacity-20 animate-pulse" />
                            </div>

                            <div className="flex-1 text-center md:text-left space-y-4 relative z-10">
                                <div className="flex flex-wrap justify-center md:justify-start items-center gap-4">
                                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">Founder Hub</h1>
                                    {user?.isVerified ? (
                                        <Badge variant="success" className="px-5 py-2 rounded-full border-emerald-500/30 bg-emerald-500/10 text-emerald-500 font-black text-[10px] uppercase tracking-[0.2em]">
                                            <ShieldCheck className="w-4 h-4 mr-2" /> Verified status
                                        </Badge>
                                    ) : (
                                        <Badge variant="warning" className="px-5 py-2 rounded-full border-amber-500/30 bg-amber-500/10 text-amber-500 font-black text-[10px] uppercase tracking-[0.2em]">
                                            <ShieldAlert className="w-4 h-4 mr-2" /> Verification Pending
                                        </Badge>
                                    )}
                                </div>
                                <div className="flex flex-wrap justify-center md:justify-start gap-6 text-lg font-medium text-muted-foreground">
                                    <div className="flex items-center gap-2.5">
                                        <Mail className="w-5 h-5 text-primary" /> {user?.email}
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Calendar className="w-5 h-5 text-primary" />
                                        Since {typeof window !== 'undefined' ? new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '...'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-4"
                    >
                        <Card className="h-full rounded-[3.5rem] border-white/5 bg-card/40 p-10 flex flex-col justify-between group overflow-hidden relative">
                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2" />
                            <div className="space-y-2">
                                <p className="text-sm font-black text-primary uppercase tracking-[0.3em] mb-4">Account Tier</p>
                                <h2 className="text-4xl font-black text-white italic">Growth Peak</h2>
                                <p className="text-muted-foreground font-medium leading-relaxed">
                                    You&apos;ve unlocked enterprise-grade credits. Keep scaling to reach Elite.
                                </p>
                            </div>
                            <Button className="mt-10 h-14 rounded-2xl font-black text-lg bg-white/5 border-white/10 hover:bg-white/10 text-foreground group-hover:border-primary group-hover:text-primary transition-all">
                                <Settings className="w-5 h-5 mr-3" /> Upgrade Profile
                            </Button>
                        </Card>
                    </motion.div>
                </div>

                {/* Dashboard Navigation / Content */}
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16 border-b border-white/5 pb-12">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                                <Gift className="w-6 h-6 text-primary" />
                            </div>
                            <h2 className="text-4xl font-black tracking-tight">Active Benefits</h2>
                        </div>
                        <p className="text-xl text-muted-foreground font-medium">Manage and access your claimed startup software assets.</p>
                    </div>
                    <Link href="/deals">
                        <Button className="h-14 px-10 rounded-full font-black text-lg shadow-2xl shadow-primary/20 group">
                            Explore New Perks <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>

                {claims.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <AnimatePresence>
                            {claims.map((claim, i) => (
                                <motion.div
                                    key={claim._id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    whileHover={{ y: -10 }}
                                >
                                    <div className="group h-full p-10 rounded-[3rem] bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-primary/20 transition-all duration-500 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-8">
                                            {claim.status === 'approved' ? (
                                                <Badge variant="success" className="rounded-full px-4 py-1.5 font-black text-[10px] uppercase tracking-widest bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Active</Badge>
                                            ) : (
                                                <Badge variant="warning" className="rounded-full px-4 py-1.5 font-black text-[10px] uppercase tracking-widest bg-amber-500/10 text-amber-500 border-amber-500/20">Pending</Badge>
                                            )}
                                        </div>

                                        <div className="space-y-8 h-full flex flex-col pt-4">
                                            <div className="w-16 h-16 bg-primary/10 rounded-[1.5rem] border border-primary/20 flex items-center justify-center font-black text-3xl text-primary group-hover:rotate-12 transition-transform duration-500">
                                                {claim.dealId.partnerName.charAt(0)}
                                            </div>

                                            <div className="flex-1">
                                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/70 mb-2">{claim.dealId.category}</p>
                                                <h3 className="text-3xl font-black text-white group-hover:text-primary transition-colors leading-tight">{claim.dealId.title}</h3>
                                                <p className="text-lg text-muted-foreground font-bold mt-2 opacity-80">{claim.dealId.partnerName}</p>
                                            </div>

                                            <div className="pt-8 border-t border-white/5 flex items-center justify-between mt-auto">
                                                <div className="space-y-1">
                                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest block">Issue Date</span>
                                                    <span className="text-base font-black text-foreground">{new Date(claim.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                                </div>
                                                <Link href={`/deals/${claim.dealId._id || claim.dealId}`}>
                                                    <Button variant="secondary" size="icon" className="w-14 h-14 rounded-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                                                        <ExternalLink className="w-6 h-6" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="py-32 flex flex-col items-center justify-center bg-white/[0.02] rounded-[4rem] border border-white/5 border-dashed relative overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                        <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-10 relative z-10">
                            <Clock className="w-16 h-16 text-muted-foreground opacity-50" />
                        </div>
                        <h3 className="text-4xl font-black mb-4 relative z-10 italic">The Vault is Empty</h3>
                        <p className="text-xl text-muted-foreground max-w-sm text-center mb-12 font-medium relative z-10">
                            You haven&apos;t secured any deals yet. Your startup&apos;s next breakthrough could be one claim away.
                        </p>
                        <Link href="/deals" className="relative z-10">
                            <Button className="px-14 h-16 rounded-full text-xl font-black shadow-2xl shadow-primary/30">
                                Browse The Ecosystem
                            </Button>
                        </Link>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
