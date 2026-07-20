/**
 * components/Journey.tsx
 * Layout principal - Exibe as 8 memórias em um caminho visual
 * Integra ProgressBar, MemoryCard, e gerencia a interação geral
 */

import React from 'react';
import { motion } from 'framer-motion';
import { ProgressBar } from './ProgressBar';
import { MemoryCard } from './MemoryCard';
import { QuizModal } from './QuizModal';
import { FinalSurprise } from './FinalSurprise';
import { useMemories } from '../contexts/MemoriesContext';
import { memories } from '../data/memories';

export function Journey() {
  const { isModalOpen, closeModal, currentMemory, unlockedCount } =
    useMemories();
  const totalMemories = memories.length;
  const isAllUnlocked = unlockedCount === totalMemories;

  return (
    <main className="max-w-5xl mx-auto pt-24 px-6">
      {/* Header decorativo */}
      <header className="text-center mb-16 relative">
        <div className="absolute inset-0 -z-10 flex justify-center -top-10 opacity-40">
          <div className="w-64 h-64 bg-picnic-pink rounded-full blur-3xl"></div>
          <div className="w-64 h-64 bg-picnic-sky rounded-full blur-3xl -ml-10 mt-10"></div>
        </div>

        <motion.h1
          className="text-5xl md:text-6xl font-serif text-emerald-800 mb-4 tracking-tight"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Nossa Jornada
        </motion.h1>
        <motion.p
          className="text-lg text-picnic-text mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Desbloqueie nossas memórias para o presente final.
        </motion.p>
        
        {/* Barra de progresso */}
        <ProgressBar current={unlockedCount} total={totalMemories} />
      </header>

      {/* Grid de cartões de memória com efeito de timeline */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Renderiza os cartões de memória */}
          {memories.map((memory, index) => (
            <MemoryCard key={memory.id} memory={memory} index={index} />
          ))}
        </motion.div>

        {/* Componente FinalSurprise (aparece quando 8/8 desbloqueado) */}
        {isAllUnlocked && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            <FinalSurprise />
          </motion.div>
        )}

        {/* Decoração de rodapé */}
        <motion.div
          className="text-center mt-16 py-8 border-t border-purple-200/50"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 text-sm mb-4">
            ✨ Cada memória é um símbolo do nosso amor ✨
          </p>
          <div className="flex justify-center gap-3">
            {['💙', '💜', '🌸', '🌙', '⭐'].map((emoji, idx) => (
              <motion.span
                key={idx}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 2,
                  delay: idx * 0.2,
                  repeat: Infinity,
                }}
                className="text-2xl"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>

      {/* Modal do Quiz */}
      <QuizModal
        memory={currentMemory}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </main>
  );
}
