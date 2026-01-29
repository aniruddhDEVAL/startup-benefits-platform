"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Shield, Zap, Sparkles, Building2, Rocket, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as any } }
  };

  return (
    <main className="flex flex-col items-center justify-center overflow-x-hidden pt-20">

      {/* Hero Section */}
      <section className="w-full relative py-20 lg:py-32 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] opacity-20 animate-pulse" />
          <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] bg-purple-500/20 rounded-full blur-[100px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] opacity-[0.03]" />
        </div>

        <div className="container max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Badge variant="secondary" className="px-4 py-1.5 rounded-full bg-white/5 border-white/10 text-primary font-medium flex items-center gap-2 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Trusted by 500+ Early Stage Founders
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1] max-w-4xl"
          >
            The Ecosystem to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary animate-gradient-x">Scale Your Vision</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed"
          >
            Access exclusive credits, enterprise tools, and expert resources
            designed specifically for high-growth startups. Stop overpaying, start scaling.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/deals">
              <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-10 rounded-full shadow-2xl shadow-primary/20 group animate-in fade-in zoom-in duration-500">
                Explore The Marketplace
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-10 rounded-full border-white/10 hover:bg-white/5 backdrop-blur-sm">
                Join Network
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Tools / Logo Cloud */}
      <section className="w-full py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="container max-w-7xl mx-auto px-4">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-10">Premium Network Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-2 font-bold text-xl"><Globe className="w-6 h-6" /> Stripe</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Zap className="w-6 h-6" /> AWS</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Building2 className="w-6 h-6" /> Notion</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Sparkles className="w-6 h-6" /> OpenAI</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Rocket className="w-6 h-6" /> HubSpot</div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="w-full py-32 container max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for Founders, by Founders</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We understand the startup journey. Our platform provides the leverage you need
            to compete with incumbents from day one.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[{
            icon: <Zap className="w-6 h-6 text-yellow-400" />,
            title: "Instant Activation",
            desc: "No long application forms. Get access to thousands in credits within minutes of verification."
          }, {
            icon: <Shield className="w-6 h-6 text-blue-400" />,
            title: "Verified Ecosystem",
            desc: "Join a curated network of legitimate founders. We verify every startup to ensure high-quality deal flow."
          }, {
            icon: <CheckCircle className="w-6 h-6 text-emerald-400" />,
            title: "Expert Curation",
            desc: "Only the tools you actually need. We reject 80% of partner requests to maintain a premium selection."
          }].map((feature, idx) => (
            <motion.div key={idx} variants={item}>
              <Card className="h-full bg-card/40 border-white/5 p-8 hover:bg-card/60 transition-all duration-300 group rounded-[2rem]">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-20 pb-40">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-[3rem] p-12 md:p-20 bg-gradient-to-br from-primary to-purple-600">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
            <div className="relative z-10 flex flex-col items-center text-center">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-8">Ready to Accelerate?</h2>
              <p className="text-white/80 text-lg md:text-xl max-w-2xl mb-12">
                Join the network of elite startups already leveraging our benefits to build the future.
                Verification takes less than 2 minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <Button size="lg" variant="secondary" className="px-10 h-14 rounded-full text-lg font-bold">
                    Start Your Application
                  </Button>
                </Link>
                <Link href="/deals">
                  <Button size="lg" variant="outline" className="px-10 h-14 rounded-full text-lg border-white/20 text-white hover:bg-white/10">
                    See All Benefits
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
