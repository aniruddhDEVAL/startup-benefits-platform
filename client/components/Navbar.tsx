"use client";

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket, Sparkles, LogOut, LayoutDashboard, Search, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 translate-y-0' : 'py-6'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`relative px-6 flex items-center justify-between h-16 rounded-full border transition-all duration-700 ${scrolled
                        ? 'bg-background/80 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
                        : 'bg-white/5 backdrop-blur-md border-white/5'
                    }`}>
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center group-hover:rotate-[10deg] transition-all duration-500 shadow-lg shadow-primary/25">
                            <Rocket className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-black text-xl tracking-tight text-foreground">
                                Startup<span className="text-primary">Evo</span>
                            </span>
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Network</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/deals" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 group">
                            Marketplace
                            <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </Link>

                        <div className="w-px h-6 bg-white/10 mx-2" />

                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link href="/dashboard">
                                    <Button variant="ghost" size="sm" className="gap-2 font-semibold text-muted-foreground hover:text-foreground">
                                        <LayoutDashboard className="w-4 h-4" />
                                        Console
                                    </Button>
                                </Link>
                                <Button
                                    onClick={logout}
                                    variant="outline"
                                    size="sm"
                                    className="rounded-full border-red-500/20 text-red-500 hover:bg-red-500/10 hover:border-red-500/40 font-bold"
                                >
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Exit
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link href="/login">
                                    <Button variant="ghost" size="sm" className="font-semibold text-muted-foreground hover:text-foreground">
                                        Sign In
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button size="sm" className="rounded-full px-8 shadow-xl shadow-primary/20 font-bold">
                                        Join Now
                                        <Sparkles className="ml-2 w-4 h-4" />
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Toggle */}
                    <div className="flex md:hidden items-center gap-4">
                        {!user && (
                            <Link href="/register">
                                <Button size="sm" className="rounded-full font-bold px-5">Join</Button>
                            </Link>
                        )}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground transition-all active:scale-90"
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -20 }}
                        className="absolute top-[calc(100%+12px)] left-4 right-4 md:hidden z-50"
                    >
                        <div className="bg-background/95 backdrop-blur-2xl border border-white/10 shadow-3xl overflow-hidden rounded-[2rem] p-4 flex flex-col gap-3">
                            <Link href="/deals" onClick={() => setIsOpen(false)}>
                                <div className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-primary/10 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                                            <Search className="w-5 h-5 text-primary" />
                                        </div>
                                        <span className="font-bold text-lg">Marketplace</span>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                            {user ? (
                                <>
                                    <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                                        <div className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-primary/10 transition-colors group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                                                    <LayoutDashboard className="w-5 h-5 text-primary" />
                                                </div>
                                                <span className="font-bold text-lg">Dashboard</span>
                                            </div>
                                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </Link>
                                    <div className="h-px bg-white/5 my-2" />
                                    <Button onClick={() => { logout(); setIsOpen(false); }} variant="destructive" className="w-full h-14 rounded-2xl text-lg font-bold">
                                        <LogOut className="w-5 h-5 mr-3" /> Logout
                                    </Button>
                                </>
                            ) : (
                                <div className="grid grid-cols-2 gap-4 mt-2">
                                    <Link href="/login" onClick={() => setIsOpen(false)} className="w-full">
                                        <Button variant="ghost" className="w-full h-14 rounded-2xl text-lg font-bold">Sign In</Button>
                                    </Link>
                                    <Link href="/register" onClick={() => setIsOpen(false)} className="w-full">
                                        <Button className="w-full h-14 rounded-2xl text-lg font-bold">Get Started</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
