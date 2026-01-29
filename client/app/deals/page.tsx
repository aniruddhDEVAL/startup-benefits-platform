"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import DealCard from '@/components/DealCard';
import { Search, Filter, Rocket, Sparkles, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface Deal {
    _id: string;
    title: string;
    description: string;
    category: string;
    partnerName: string;
    isLocked: boolean;
}

export default function DealsPage() {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        const fetchDeals = async () => {
            try {
                const res = await api.get('/deals');
                setDeals(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDeals();
    }, []);

    const categories = ['All', ...new Set(deals.map(d => d.category))];

    const filteredDeals = deals.filter(deal => {
        const matchesSearch = deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            deal.partnerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            deal.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || deal.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-background pt-28 pb-20">
            {/* Header section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                <div className="relative p-12 md:p-20 rounded-[3rem] overflow-hidden bg-white/[0.02] border border-white/5">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-sm mb-6"
                        >
                            <Rocket className="w-5 h-5" />
                            Startup Marketplace
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-black tracking-tight mb-6"
                        >
                            Redeem Your <span className="text-primary italic">Innovation</span> Credits
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-muted-foreground leading-relaxed"
                        >
                            Browse through our hand-picked selection of high-value deals.
                            From cloud infrastructure to marketing automation, we&apos;ve got you covered.
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sticky top-24 z-30">
                <div className="bg-background/60 backdrop-blur-xl border border-white/10 p-4 rounded-[2rem] shadow-2xl flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full group">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                            placeholder="Search by tool name, partner, or use case..."
                            className="pl-14 h-14 rounded-2xl bg-white/5 border-white/5 focus:bg-white/10 transition-all text-lg"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto px-2">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 h-12 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === category
                                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                                    : 'bg-white/5 text-muted-foreground hover:bg-white/10 border border-white/5'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="h-10 w-px bg-white/10 hidden md:block" />

                    <Button variant="ghost" size="icon" className="h-14 w-14 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hidden md:flex">
                        <SlidersHorizontal className="w-5 h-5" />
                    </Button>
                </div>
            </div>

            {/* Content section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="h-[480px] rounded-[3rem] bg-white/[0.02] border border-white/5 p-8 flex flex-col gap-6">
                                <Skeleton className="w-16 h-16 rounded-2xl" />
                                <div className="space-y-4">
                                    <Skeleton className="h-8 w-3/4 rounded-lg" />
                                    <Skeleton className="h-4 w-1/2 rounded-lg" />
                                </div>
                                <Skeleton className="flex-grow rounded-2xl" />
                                <Skeleton className="h-12 w-full rounded-2xl" />
                            </div>
                        ))}
                    </div>
                ) : filteredDeals.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredDeals.map((deal, idx) => (
                                <DealCard key={deal._id} deal={deal} index={idx} />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-32 flex flex-col items-center justify-center text-center bg-white/[0.02] rounded-[3rem] border border-white/5 border-dashed"
                    >
                        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-8">
                            <Search className="w-10 h-10 text-muted-foreground" />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">No deals matched your search</h2>
                        <p className="text-muted-foreground max-w-md mx-auto mb-10 text-lg">
                            Try adjusting your filters or search terms to find what you're looking for.
                        </p>
                        <Button
                            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                            className="h-14 px-10 rounded-full text-lg shadow-xl shadow-primary/20"
                        >
                            Reset Explore View
                        </Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
