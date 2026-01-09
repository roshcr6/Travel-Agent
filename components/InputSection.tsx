'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { TravelPlan, TravelPhase } from '../types';

interface InputSectionProps {
  onPlanGenerated: (plan: TravelPlan, phase: TravelPhase) => void;
  onLoadingChange: (loading: boolean) => void;
}

export default function InputSection({ onPlanGenerated, onLoadingChange }: InputSectionProps) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (input.trim().length < 10) {
      toast.error('Please provide more details about your trip');
      return;
    }

    setIsLoading(true);
    onLoadingChange(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input: input.trim(),
          focusMode: false,
        }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Failed to generate plan');
      }

      onPlanGenerated(result.data, result.data.visualState);
      toast.success('Travel plan generated successfully!');
    } catch (error) {
      console.error('Generation error:', error);
      toast.error(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
      onLoadingChange(false);
    }
  };

  return (
    <div className="container-premium">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Start Planning
          </h2>
          <p className="text-gray-400 text-lg">
            Paste your messy travel notes. We'll do the rest.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass rounded-3xl p-8 md:p-12">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Example: need to book tokyo flight next week, pack winter clothes, currency exchange, hotel checkout 10am, visit shibuya crossing, try ramen..."
              className="w-full bg-transparent text-white placeholder-gray-500 resize-none outline-none"
              rows={8}
              disabled={isLoading}
              maxLength={5000}
            />
            
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/10">
              <span className="text-sm text-gray-500">
                {input.length} / 5000 characters
              </span>
              
              <motion.button
                type="submit"
                disabled={isLoading || input.trim().length < 10}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-premium disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Plan
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </form>

        {/* Example Prompts */}
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {[
            'Business trip to NYC next Monday...',
            'Weekend getaway to Paris, need visa...',
            'Family vacation Dubai, 5 people...',
          ].map((example, idx) => (
            <motion.button
              key={idx}
              onClick={() => setInput(example)}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-4 text-left text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
            >
              {example}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
