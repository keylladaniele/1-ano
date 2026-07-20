/**
 * components/MemoryCard.tsx
 * Cartão individual de memória com animações fluidas e feedback visual
 * Usa Framer Motion para hover, tap e variações de estado
 */

import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { Memory } from '../types/index';
import { useMemories } from '../contexts/MemoriesContext';
import { Lock } from 'lucide-react';

interface MemoryCardProps {
  memory: Memory;
  index: number;
}

export function MemoryCard({ memory, index }: MemoryCardProps) {
  const { unlockedMemories, openModal } = useMemories();
  const isUnlocked = unlockedMemories.has(memory.phase);

  // Seleciona o ícone do Lucide dinamicamente
  const IconComponent = (
    LucideIcons as Record<string, React.ComponentType<{ size?: number }>>
  )[memory.icon] || LucideIcons.Heart;

  const handleCardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openModal(memory);
  };

  const isActive = unlockedMemories.size + 1 === memory.phase;
  const isLocked = !isUnlocked && !isActive;

  if (isUnlocked) {
    return (
      <motion.div
        className="bg-picnic-grass/40 border border-green-200 rounded-2xl p-6 flex flex-col items-center text-center shadow-sm relative overflow-hidden h-full cursor-pointer"
        onClick={handleCardClick}
        whileHover={{ y: -4 }}
      >
        <div className="p-4 bg-white rounded-full text-green-600 mb-4 shadow-sm">
          <IconComponent size={24} />
        </div>
        <h3 className="font-bold text-green-900 mb-2">{memory.title}</h3>
        <p className="text-xs text-green-700 mt-auto font-semibold flex items-center gap-1">
          <LucideIcons.Unlock size={12} /> Completado
        </p>
      </motion.div>
    );
  }

  if (isActive) {
    return (
      <motion.div
        className="bg-white border-2 border-pink-300 rounded-2xl p-6 flex flex-col items-center text-center shadow-xl transform scale-105 relative cursor-pointer hover:border-pink-400 transition-all h-full"
        onClick={handleCardClick}
        whileHover={{ scale: 1.08 }}
      >
        <span className="absolute top-3 right-3 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
        </span>
        <div className="p-4 bg-picnic-pink text-picnic-accent rounded-full mb-4">
          <IconComponent size={32} />
        </div>
        <h3 className="font-bold text-gray-800 text-lg mb-2">{memory.title}</h3>
        <p className="text-sm text-pink-600 mt-auto font-bold flex items-center gap-2">
          Clique para jogar <LucideIcons.ArrowRight size={16} />
        </p>
      </motion.div>
    );
  }

  // isLocked
  return (
    <div className="bg-white/50 border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center opacity-60 grayscale h-full">
      <div className="p-4 bg-gray-100 rounded-full text-gray-400 mb-4">
        <IconComponent size={24} />
      </div>
      <h3 className="font-bold text-gray-500 mb-2">{memory.title}</h3>
      <p className="text-xs text-gray-400 mt-auto font-semibold flex items-center gap-1">
        <LucideIcons.Lock size={12} /> Bloqueado
      </p>
    </div>
  );
}
