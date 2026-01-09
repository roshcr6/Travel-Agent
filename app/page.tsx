'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TravelGlobe from '@/components/TravelGlobe';
import InputSection from '@/components/InputSection';
import ResultsSection from '@/components/ResultsSection';
import Header from '@/components/Header';
import { TravelPlan, TravelPhase } from '../types';

export default function HomePage() {
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<TravelPhase>('PRE_DEPARTURE');
  const [focusMode, setFocusMode] = useState(false);

  return (
    <main className="min-h-screen bg-premium-black grid-bg">
      <Header />
      
      {/* Hero Section with 3D Globe */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Globe Background */}
        <div className="absolute inset-0 z-0">
          <TravelGlobe phase={currentPhase} />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-premium-black/50 to-premium-black z-10" />
        
        {/* Content */}
        <div className="relative z-20 container-premium text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
              <span className="text-gradient">TripStruct AI</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto font-light">
              Transform chaotic travel notes into structured,
              <br />
              intelligent action plans. Anywhere. Instantly.
            </p>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-gray-500 uppercase tracking-widest">Scroll</span>
            <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
              <motion.div
                className="w-1.5 h-1.5 bg-premium-accent rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Input Section */}
      <section className="section-spacing">
        <InputSection
          onPlanGenerated={(plan, phase) => {
            setTravelPlan(plan);
            setCurrentPhase(phase);
          }}
          onLoadingChange={setIsLoading}
        />
      </section>

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {travelPlan && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="section-spacing"
          >
            <ResultsSection
              plan={travelPlan}
              focusMode={focusMode}
              onFocusModeToggle={() => setFocusMode(!focusMode)}
            />
          </motion.section>
        )}
      </AnimatePresence>

      {/* Feature Highlights */}
      <section className="section-spacing border-t border-white/5">
        <div className="container-premium">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Universal Intelligence',
                description: 'Works for any destination worldwide. No geographic limitations.',
              },
              {
                title: 'Focus Mode',
                description: 'Filter noise. See only what matters right now.',
              },
              {
                title: 'Phase-Aware',
                description: 'Automatically organizes tasks by travel timeline.',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="glass rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="container-premium text-center text-gray-500 text-sm">
          <p>© 2026 TripStruct AI. Built with precision and care.</p>
        </div>
      </footer>
    </main>
  );
}
