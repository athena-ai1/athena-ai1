'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, BarChart3, ArrowRight, Layers, Globe, TrendingUp } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* Central glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full animate-pulse-glow"
        style={{
          background: 'radial-gradient(ellipse, rgba(92,124,255,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Neon accent glow */}
      <div
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,224,255,0.04) 0%, transparent 70%)',
          animation: 'pulse-glow 5s ease-in-out infinite',
          animationDelay: '1.5s',
        }}
      />

      {/* Floating particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 2 === 0 ? '#5C7CFF' : '#00E0FF',
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
            opacity: 0.3,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
}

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

function StatCard({ value, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <p className="text-2xl sm:text-3xl font-bold gradient-text mb-1">{value}</p>
      <p className="text-xs text-text-muted uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <HeroBackground />
      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 relative z-10">
        <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Left — Hero Text */}
              <div className="flex-1 text-center lg:text-left max-w-xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                    style={{
                      background: 'rgba(92,124,255,0.08)',
                      border: '1px solid rgba(92,124,255,0.15)',
                    }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
                    <span className="text-xs font-medium text-accent-primary">Live on BNB Chain</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
                    <span className="text-text-primary">Intelligent</span>
                    <br />
                    <span className="gradient-text">Swap Routing</span>
                    <br />
                    <span className="text-text-primary">Protocol</span>
                  </h1>

                  <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8 max-w-md mx-auto lg:mx-0">
                    Athena analyzes liquidity across multiple DEXs on BNB Chain
                    to find the optimal swap route for every trade — minimizing
                    slippage and maximizing output.
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-center lg:justify-start gap-8 sm:gap-12">
                    <StatCard value="2+" label="DEXs Aggregated" delay={0.3} />
                    <div className="w-px h-10 bg-border" />
                    <StatCard value="12+" label="Tokens Supported" delay={0.4} />
                    <div className="w-px h-10 bg-border hidden sm:block" />
                    <div className="hidden sm:block">
                      <StatCard value="<1s" label="Route Analysis" delay={0.5} />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right — Hero Graphic / Placeholder */}
              <div className="w-full lg:w-auto flex justify-center">
                <div className="relative w-full max-w-[480px] aspect-[4/5] rounded-3xl skeu-panel overflow-hidden flex flex-col items-center justify-center border border-accent-primary/20">
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="w-24 h-24 mb-6 rounded-2xl flex items-center justify-center animate-float relative z-10"
                    style={{ background: 'linear-gradient(135deg, #5C7CFF, #00E0FF)', boxShadow: '0 10px 30px rgba(92,124,255,0.4)' }}
                  >
                    <Zap size={48} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-text-primary z-10">Smart Routing Engine</h3>
                  <p className="text-sm text-text-muted mt-2 px-8 text-center z-10">Finding the best liquidity paths across all BNB Chain DEXs automatically.</p>

                  {/* Decorative lines */}
                  <div className="absolute top-1/2 left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent to-accent-primary/40 -translate-y-[60px]" />
                  <div className="absolute top-1/2 right-0 w-1/3 h-[1px] bg-gradient-to-l from-transparent to-accent-primary/40 -translate-y-[60px]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 px-4 border-t border-border/30">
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
                description="Analyzes direct and multi-hop paths across multiple DEXs to find the best output amount for every swap."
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
                description="Aggregates liquidity from PancakeSwap, SushiSwap, and more to ensure access to the deepest pools."
                delay={0.3}
              />
              <FeatureCard
                icon={<BarChart3 size={20} className="text-accent-primary" />}
                title="Real-Time Analytics"
                description="View price impact, estimated output, swap route visualization, and savings vs alternative routes."
                delay={0.4}
              />
              <FeatureCard
                icon={<Globe size={20} className="text-accent-primary" />}
                title="Free Infrastructure"
                description="Runs entirely on public RPCs and on-chain data — no paid APIs, no centralized dependencies."
                delay={0.5}
              />
              <FeatureCard
                icon={<TrendingUp size={20} className="text-accent-primary" />}
                title="Multi-Hop Routing"
                description="Automatically discovers multi-hop routes through intermediate tokens like WBNB, BUSD, and USDT."
                delay={0.6}
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-24 px-4 border-t border-border/30">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="skeu-panel p-8 sm:p-12 relative overflow-hidden">
                {/* Background glow */}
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
                      Launch App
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
      </main>

      <Footer />
    </div>
  );
}
