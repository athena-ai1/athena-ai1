'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, BarChart3, ArrowRight, Layers, Globe, TrendingUp, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import BentoSection from '@/components/landing/BentoSection';
import EcosystemMarquee from '@/components/landing/EcosystemMarquee';
import LiveProtocolStats from '@/components/landing/LiveProtocolStats';
import AiCopilotShowcase from '@/components/landing/AiCopilotShowcase';
import FaqSection from '@/components/landing/FaqSection';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />

      {/* Hero Section with 3D background */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* Bento Grid Section */}
      <BentoSection />

      {/* Ecosystem Marquee */}
      <EcosystemMarquee />

      {/* Live Protocol Stats */}
      <LiveProtocolStats />

      {/* AI Copilot Showcase */}
      <AiCopilotShowcase />

      {/* FAQ Section */}
      <FaqSection />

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
