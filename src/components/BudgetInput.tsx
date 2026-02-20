import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import React, { useState } from 'react';

interface BudgetInputProps {
  onSetBudget: (amount: number) => void;
}

export function BudgetInput({ onSetBudget }: BudgetInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value) {
      onSetBudget(parseInt(value));
    }
  };

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          <span>Smart Shopping Assistant</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-emerald-950 mb-6 tracking-tight">
          Shop smarter, <br/>
          <span className="text-emerald-600">stay on budget.</span>
        </h1>
        
        <p className="text-lg text-gray-600 mb-12 max-w-lg mx-auto">
          Enter your grocery budget and let our AI help you find the best value combinations and personalized suggestions.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-md mx-auto">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter budget (e.g. ₹2000)"
            className="w-full px-6 py-5 text-lg bg-white rounded-2xl shadow-lg border-2 border-transparent focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all placeholder:text-gray-300"
            autoFocus
          />
          <button 
            type="submit"
            disabled={!value}
            className="absolute right-2 top-2 bottom-2 px-6 bg-emerald-900 text-white rounded-xl font-medium hover:bg-emerald-800 disabled:opacity-0 disabled:scale-90 transition-all flex items-center gap-2"
          >
            Start
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 flex justify-center gap-4 text-sm text-gray-400">
          <span>Popular: ₹500</span>
          <span>₹1000</span>
          <span>₹2000</span>
        </div>
      </motion.div>
    </div>
  );
}
