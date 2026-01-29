"use client";

import { useEffect, useState, use } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Lock, Unlock, CheckCircle, AlertCircle, ArrowLeft, ExternalLink, ShieldCheck, Sparkles, Building2, Zap, Rocket, Info } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface Deal {
    _id: string;
    title: string;
    description: string;
    category: string;
    partnerName: string;
    eligibilityCriteria: string;
    isLocked: boolean;
}

export default function DealDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { user, loading: authLoading } = useAuth();
    const [deal, setDeal] = useState<Deal | null>(null);
    const [loading, setLoading] = useState(true);
    const [claiming, setClaiming] = useState(false);
    const [claimed, setClaimed] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get(`/deals/${id}`);
                setDeal(res.data);

                if (user) {
                    const claimsRes = await api.get('/claims/my');
                    const hasClaimed = claimsRes.data.some((c: any) => c.dealId._id === id || c.dealId === id);
                    if (hasClaimed) setClaimed(true);
                }

            } catch (err) {
                console.error(err);
                setError('Failed to load deal details.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, user]);

    const handleClaim = async () => {
        if (!user) return;
        setClaiming(true);
        try {
            await api.post('/claims', { dealId: id });
            setClaimed(true);
        } catch (err: any) {
            console.error(err);
            alert(err.response?.data?.msg || 'Failed to claim deal');
        } finally {
            setClaiming(false);
        }
    };

    if (loading || authLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center">
                <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
                </div>
                <p className="mt-8 text-xl font-bold text-muted-foreground animate-pulse tracking-tight">Accessing Secure Vault...</p>
            </div>
        );
    }

    if (!deal) {
        return (
            <div className="min-h-screen bg-background pt-32 pb-20 px-4 text-center">
                <div className="max-w-md mx-auto p-12 rounded-[3rem] bg-white/[0.02] border border-white/5">
                    <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4">Deal Not Found</h2>
                    <p className="text-muted-foreground mb-8">This offer might have expired or been removed from our marketplace.</p>
                    <Link href="/deals">
                        <Button className="h-14 px-8 rounded-full">Explore Other Perks</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const isEligible = !deal.isLocked || (user && user.isVerified);
    const canClaim = user && isEligible && !claimed;

    return (
        <div className="min-h-screen bg-background relative pb-32 pt-28">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-[700px] bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <Link href="/deals">
                    <Button variant="ghost" size="sm" className="mb-12 group text-muted-foreground hover:text-foreground bg-white/5 border border-white/5 px-6 rounded-full">
                        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                        Back to Marketplace
                    </Button>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Main Content Column */}
                    <div className="lg:col-span-8 space-y-16">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                        >
                            <div className="flex flex-wrap items-center gap-4">
                                <Badge variant="secondary" className="px-5 py-2 rounded-full bg-primary/20 text-primary border-primary/30 font-bold uppercase tracking-widest text-xs">
                                    {deal.category}
                                </Badge>
                                <div className="h-6 w-px bg-white/10" />
                                <div className="flex items-center gap-2 text-muted-foreground font-bold text-sm tracking-tight">
                                    <Building2 className="w-5 h-5 text-primary" />
                                    {deal.partnerName}
                                </div>
                            </div>

                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[0.95]">
                                {deal.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-8 text-xl font-medium text-muted-foreground border-y border-white/5 py-8">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center font-black text-primary border border-white/10">
                                        {deal.partnerName.charAt(0)}
                                    </div>
                                    <span className="text-white font-bold">{deal.partnerName} Official</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Zap className="w-6 h-6 text-yellow-400" />
                                    <span>Instant Activation</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="space-y-12"
                        >
                            <div className="prose prose-invert max-w-none">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                                        <Sparkles className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-3xl font-black tracking-tight">Benefit Overview</h3>
                                </div>
                                <p className="text-xl text-muted-foreground leading-relaxed whitespace-pre-wrap font-medium">
                                    {deal.description}
                                </p>
                            </div>

                            <div className="p-10 md:p-14 rounded-[3.5rem] bg-white/[0.03] border border-white/5 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-emerald-500/10 transition-colors" />
                                <div className="relative z-10 space-y-8">
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                                            <ShieldCheck className="w-7 h-7 text-emerald-400" />
                                        </div>
                                        <h3 className="text-2xl font-black tracking-tight">Qualification Required</h3>
                                    </div>
                                    <div className="p-8 bg-black/40 rounded-[2rem] border border-white/5 backdrop-blur-sm">
                                        <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                                            {deal.eligibilityCriteria}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white/5 px-4 py-2 rounded-full w-fit font-bold uppercase tracking-wider">
                                        <Info className="w-4 h-4" />
                                        Identity verification required for this claim
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Action Column */}
                    <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Card className="rounded-[3rem] border-white/10 shadow-3xl bg-card overflow-hidden">
                                <div className="bg-gradient-to-r from-primary to-purple-600 px-8 py-6 flex items-center justify-between text-white">
                                    <div className="flex items-center gap-2">
                                        <Rocket className="w-5 h-5 font-bold" />
                                        <span className="font-black uppercase tracking-widest text-xs">Access Portal</span>
                                    </div>
                                    <Badge variant="secondary" className="bg-white/20 border-transparent text-white font-black uppercase text-[10px] tracking-widest">
                                        Partner ID: {id.substring(0, 6)}
                                    </Badge>
                                </div>
                                <CardContent className="p-10 space-y-8">
                                    <div className="space-y-6">
                                        {!user ? (
                                            <div className="p-8 bg-white/5 rounded-[2.5rem] text-center space-y-6 border border-white/5">
                                                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                                                    <Lock className="w-8 h-8 text-muted-foreground" />
                                                </div>
                                                <p className="font-bold text-lg leading-snug">Authenticate your account to view this redemption portal.</p>
                                                <Link href="/login" className="block w-full">
                                                    <Button className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20">Sign In to Continue</Button>
                                                </Link>
                                            </div>
                                        ) : claimed ? (
                                            <div className="p-10 bg-emerald-500/10 border border-emerald-500/20 rounded-[3rem] text-center space-y-6">
                                                <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto shadow-inner shadow-emerald-500/50">
                                                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                                                </div>
                                                <div className="space-y-2">
                                                    <p className="font-black text-emerald-500 text-3xl">Success!</p>
                                                    <p className="text-lg text-muted-foreground font-bold">Your claim for {deal.partnerName} has been processed.</p>
                                                </div>
                                                <Link href="/dashboard" className="block w-full">
                                                    <Button variant="outline" className="w-full h-14 rounded-2xl border-emerald-500/20 hover:bg-emerald-500/10 text-emerald-400 font-bold text-lg">Go to My Assets</Button>
                                                </Link>
                                            </div>
                                        ) : !isEligible ? (
                                            <div className="p-10 bg-amber-500/10 border border-amber-500/20 rounded-[3rem] space-y-6 text-center">
                                                <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto">
                                                    <Lock className="w-8 h-8 text-amber-500" />
                                                </div>
                                                <p className="text-xl font-black text-amber-500">Verification Pending</p>
                                                <p className="text-muted-foreground font-medium leading-relaxed">
                                                    This premium benefit is exclusively for verified founders. Complete your startup profile to unlock.
                                                </p>
                                                <Link href="/dashboard">
                                                    <Button className="w-full h-14 rounded-2xl font-black text-lg" variant="secondary">Start Verification</Button>
                                                </Link>
                                            </div>
                                        ) : (
                                            <div className="space-y-8">
                                                <div className="p-6 bg-emerald-500/5 rounded-2xl flex items-center gap-4 border border-emerald-500/10">
                                                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                                                        <ShieldCheck className="w-6 h-6 text-emerald-400" />
                                                    </div>
                                                    <span className="text-sm font-bold text-emerald-400 uppercase tracking-wide leading-tight">Identity verified. You are eligible for this perk.</span>
                                                </div>
                                                <Button
                                                    onClick={handleClaim}
                                                    disabled={claiming}
                                                    className="w-full h-16 text-xl font-black shadow-2xl shadow-primary/30 rounded-2xl transition-all active:scale-95"
                                                >
                                                    {claiming ? (
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                            Processing Claim...
                                                        </div>
                                                    ) : 'Redeem Offer Now'}
                                                </Button>
                                                <p className="text-xs text-center text-muted-foreground font-bold uppercase tracking-[0.1em] opacity-60">
                                                    Terms & conditions apply as per {deal.partnerName} policy.
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-8 border-t border-white/5 flex flex-col gap-6">
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground font-bold text-sm uppercase tracking-widest">Industry</span>
                                            <span className="font-black text-foreground">{deal.category}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground font-bold text-sm uppercase tracking-widest">Expiration</span>
                                            <span className="font-black text-foreground">30 Days Left</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground font-bold text-sm uppercase tracking-widest">Support</span>
                                            <span className="font-black text-foreground">Included</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <div className="mt-8 p-6 rounded-3xl bg-white/5 border border-white/5 flex items-center gap-6">
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <Sparkles className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm font-black text-foreground uppercase tracking-widest">Premium Support</p>
                                    <p className="text-xs text-muted-foreground font-medium">Included with all network deals</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
