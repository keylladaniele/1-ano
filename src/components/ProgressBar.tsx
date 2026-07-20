/**
 * components/ProgressBar.tsx
 * Barra de progresso visual mostrando quantas memórias foram desbloqueadas
 * Animação fluida e indicadores visuais claros
 */

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = (current / total) * 100;
  const isComplete = current === total;

  return (
    <>
      <div className="w-full max-w-lg mx-auto bg-white rounded-full h-5 p-1 shadow-inner border border-gray-100">
        <motion.div 
          className="bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 h-full rounded-full relative"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/30 rounded-r-full"></div>
        </motion.div>
      </div>
      <p className="mt-3 text-sm font-bold text-gray-500 uppercase tracking-widest">{current} / {total} Memórias</p>
    </>
  );
}
