"use client";

import Link from "next/link";
import { Rocket, Twitter, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-background border-t border-white/5 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1 space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
                                <Rocket className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-black text-2xl tracking-tight text-white">Startup<span className="text-primary italic">Evo</span></span>
                        </Link>
                        <p className="text-muted-foreground font-medium leading-relaxed">
                            The premier ecosystem for high-growth founders to access the tools they need to build the future.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors border border-white/5">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors border border-white/5">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors border border-white/5">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Marketplace</h4>
                        <ul className="space-y-4">
                            <li><Link href="/deals" className="text-muted-foreground hover:text-primary transition-colors font-medium">All Deals</Link></li>
                            <li><Link href="/deals" className="text-muted-foreground hover:text-primary transition-colors font-medium">Cloud Credits</Link></li>
                            <li><Link href="/deals" className="text-muted-foreground hover:text-primary transition-colors font-medium">Marketing Tools</Link></li>
                            <li><Link href="/deals" className="text-muted-foreground hover:text-primary transition-colors font-medium">Development</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">About Us</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Network Partners</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-sm mb-6">Support</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Partner With Us</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Founder Help</Link></li>
                            <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Contact Security</Link></li>
                            <li className="flex items-center gap-2 text-primary font-bold">
                                <Mail className="w-4 h-4" /> support@startupevo.net
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground font-medium">
                        © {new Date().getFullYear()} StartupEvo Network. Accelerating Innovation.
                    </p>
                    <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-widest opacity-40">
                        <span>Server: US-EAST-1</span>
                        <span>Status: All Systems Operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
