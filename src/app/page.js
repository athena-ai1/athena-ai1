'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, BarChart3, ArrowRight, Layers, Globe, TrendingUp, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/landing/HeroSection';
import Link from 'next/link';

function FeatureCard({ icon, title, description, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="skeu-panel group hover:border-accent-primary/20 transition-colors duration-300"
    >
      <div className="p-6">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-lg"
          style={{
            background: 'rgba(92,124,255,0.08)',
            border: '1px solid rgba(92,124,255,0.12)',
          }}
        >
          {icon}
        </div>
        <h3 className="text-base font-semibold text-text-primary mb-2">{title}</h3>
        <p className="text-sm text-text-muted leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />

      {/* Hero Section with 3D background */}
      <HeroSection />

      {/* Features Section */}
      <section id="features" className="py-16 sm:py-24 px-4 border-t border-border/30 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
              Why <span className="gradient-text">Athena?</span>
            </h2>
            <p className="text-text-muted max-w-lg mx-auto">
              A routing intelligence layer built for decentralized trading efficiency
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <FeatureCard
              icon={<Zap size={20} className="text-accent-primary" />}
              title="Optimal Route Finding"
              description="Analyzes direct and multi-hop paths across 6 DEXs to find the best output amount for every swap."
              delay={0.1}
            />
            <FeatureCard
              icon={<Shield size={20} className="text-accent-primary" />}
              title="Slippage Protection"
              description="Calculates price impact and enforces slippage tolerance to protect against unfavorable trade execution."
              delay={0.2}
            />
            <FeatureCard
              icon={<Layers size={20} className="text-accent-primary" />}
              title="Multi-DEX Aggregation"
              description="Aggregates liquidity from PancakeSwap, SushiSwap, BiSwap, MDEX, BabySwap, and ApeSwap."
              delay={0.3}
            />
            <FeatureCard
              icon={<BarChart3 size={20} className="text-accent-primary" />}
              title="Real-Time Analytics"
              description="Live token analytics, gas tracking, price impact, route visualization, and DEX comparison."
              delay={0.4}
            />
            <FeatureCard
              icon={<Sparkles size={20} className="text-accent-primary" />}
              title="AI-Powered Insights"
              description="Built-in AI assistant powered by Llama 4 that analyzes your trades and suggests optimal strategies."
              delay={0.5}
            />
            <FeatureCard
              icon={<TrendingUp size={20} className="text-accent-primary" />}
              title="Portfolio Tracking"
              description="Track your token holdings, view allocation breakdown, estimated USD value, and swap directly from your portfolio."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-4 border-t border-border/30 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="skeu-panel p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-30"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(92,124,255,0.15), transparent 70%)',
                }}
              />
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3">
                  Start Trading Smarter
                </h2>
                <p className="text-text-muted mb-8 max-w-md mx-auto">
                  Connect your wallet and let Athena find the best route for your swaps on BNB Chain.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/swap" className="glow-btn px-8 py-3 text-sm inline-flex items-center gap-2">
                    Swap Now
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href="https://bscscan.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 rounded-xl text-sm font-medium border border-border text-text-secondary hover:text-text-primary hover:border-border-hover transition-colors"
                  >
                    View on BscScan
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
