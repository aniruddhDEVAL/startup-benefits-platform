"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Unlock, ArrowUpRight, ExternalLink, Sparkles, Zap, Building } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Deal {
    _id: string;
    title: string;
    description: string;
    category: string;
    partnerName: string;
    isLocked: boolean;
}

interface DealCardProps {
    deal: Deal;
    index: number;
}

export default function DealCard({ deal, index }: DealCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="h-full"
        >
            <Card className="h-full flex flex-col overflow-hidden bg-card/40 backdrop-blur-sm hover:bg-card/60 transition-all duration-500 border-white/5 hover:border-primary/30 group relative rounded-[2rem]">
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />

                <CardHeader className="p-8 pb-4 relative space-y-6">
                    <div className="flex justify-between items-start">
                        <div className="bg-primary/10 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black text-primary border border-primary/20 group-hover:rotate-6 transition-transform duration-500 shadow-inner">
                            {deal.partnerName.charAt(0)}
                        </div>
                        {deal.isLocked ? (
                            <Badge variant="warning" className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-amber-500/20 bg-amber-500/10 text-amber-500">
                                <Lock className="w-3 h-3 mr-1.5" /> Locked
                            </Badge>
                        ) : (
                            <Badge variant="success" className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                                <Unlock className="w-3 h-3 mr-1.5" /> Claimable
                            </Badge>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-white/5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground border-white/5">
                                {deal.category}
                            </Badge>
                            <div className="flex items-center gap-1 text-[10px] font-bold text-primary/70 uppercase tracking-widest">
                                <Zap className="w-3 h-3" /> Featured
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                            {deal.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                            <Building className="w-3.5 h-3.5" />
                            <span>{deal.partnerName}</span>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="px-8 py-2 flex-grow">
                    <p className="text-muted-foreground text-base line-clamp-3 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                        {deal.description}
                    </p>
                </CardContent>

                <CardFooter className="p-8 pt-6">
                    <Link href={`/deals/${deal._id}`} className="w-full">
                        <Button className="w-full h-12 rounded-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 font-bold border-white/10" variant="secondary">
                            View Deal Details
                            <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
