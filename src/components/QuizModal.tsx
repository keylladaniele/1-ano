/**
 * components/QuizModal.tsx
 * Modal interativo com pergunta de múltipla escolha
 * Feedback visual: erro = agitação, acerto = confete + brilho
 * Usa shadcn/ui Dialog e Framer Motion para animações
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Memory } from '../types/index';
import { useMemories } from '../contexts/MemoriesContext';
import { CheckCircle, XCircle } from 'lucide-react';
import Confetti from 'react-confetti';

interface QuizModalProps {
  memory: Memory | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Confete simples usando divs em vez de biblioteca externa
 * (mais leve e integrado)
 */
function SimpleConfetti() {
  const confettiPieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.2,
    duration: 2 + Math.random() * 1,
    color: ['#a78bfa', '#ec4899', '#60a5fa', '#34d399', '#fbbf24'][
      Math.floor(Math.random() * 5)
    ],
  }));

  return (
    <>
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="fixed pointer-events-none w-2 h-2 rounded-full"
          style={{
            left: `${piece.left}%`,
            top: '-10px',
            backgroundColor: piece.color,
          }}
          initial={{ opacity: 1, y: 0, rotate: 0 }}
          animate={{
            opacity: 0,
            y: window.innerHeight + 20,
            rotate: 360,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </>
  );
}

export function QuizModal({ memory, isOpen, onClose }: QuizModalProps) {
  const { unlockMemory, currentMemory } = useMemories();
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [shakeError, setShakeError] = useState(false);

  const timeoutRefs = useRef<NodeJS.Timeout[]>([]);

  // Reseta o estado e limpa os timers quando o modal abre/fecha
  useEffect(() => {
    if (!isOpen) {
      setSelectedAnswer(null);
      setIsSubmitted(false);
      setIsCorrect(null);
      setShowConfetti(false);
      setShakeError(false);
      // Limpa os timers pendentes para não fechar o próximo modal acidentalmente
      timeoutRefs.current.forEach(clearTimeout);
      timeoutRefs.current = [];
    }
  }, [isOpen]);

  if (!memory) return null;

  const handleAnswerSelect = (optionId: string) => {
    if (!isSubmitted) {
      setSelectedAnswer(optionId);
    }
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    const correct = selectedAnswer === memory.correctAnswerId;
    setIsCorrect(correct);
    setIsSubmitted(true);

    if (correct) {
      setShowConfetti(true);
      // Desbloqueia a memória após pequeno delay para efeito
      const t1 = setTimeout(() => {
        unlockMemory(memory.phase);
      }, 500);
      // Fecha o modal após animação
      const t2 = setTimeout(() => {
        onClose();
      }, 2500);
      timeoutRefs.current.push(t1, t2);
    } else {
      setShakeError(true);
      const t3 = setTimeout(() => setShakeError(false), 500);
      timeoutRefs.current.push(t3);
    }
  };

  const handleTryAgain = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setIsCorrect(null);
    setShakeError(false);
  };

  return (
    <>
      {/* Confete animado ao acertar */}
      {showConfetti && <SimpleConfetti />}

      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent
          className={`
            max-w-lg backdrop-blur-sm border-2 border-white/20
            bg-gradient-to-br from-white/95 to-purple-50/95
            shadow-2xl
            ${shakeError ? 'animate-shake' : ''}
          `}
        >
          {/* Efeito de agitação para erro */}
          <motion.div
            animate={shakeError ? { x: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="w-full"
          >
            <DialogHeader className="mb-6">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DialogTitle className="text-2xl font-bold text-gray-800">
                  {memory.title}
                </DialogTitle>
                <DialogDescription className="text-gray-600 mt-2">
                  {memory.emoji} Responda corretamente para desbloquear
                </DialogDescription>
              </motion.div>
            </DialogHeader>

            {/* Conteúdo da história */}
            {!isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="mb-6 p-4 bg-white/60 rounded-xl border border-purple-100"
              >
                <p className="text-sm text-gray-700 leading-relaxed">
                  {memory.fullStory}
                </p>
              </motion.div>
            )}

            {/* Pergunta do quiz */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-6"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {memory.quizQuestion}
              </h3>

              {/* Opções de resposta */}
              <div className="space-y-3">
                {memory.quizOptions.map((option, idx) => (
                  <motion.button
                    key={option.id}
                    onClick={() => handleAnswerSelect(option.id)}
                    disabled={isSubmitted}
                    whileHover={!isSubmitted ? { scale: 1.02 } : {}}
                    whileTap={!isSubmitted ? { scale: 0.98 } : {}}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.25 + idx * 0.1 }}
                    className={`
                      w-full p-3 text-left rounded-lg font-medium
                      border-2 transition-all duration-200
                      ${
                        isSubmitted
                          ? option.id === memory.correctAnswerId
                            ? 'border-green-400 bg-green-50 text-green-900'
                            : option.id === selectedAnswer
                            ? 'border-red-400 bg-red-50 text-red-900'
                            : 'border-gray-200 bg-gray-50 text-gray-600'
                          : selectedAnswer === option.id
                          ? 'border-purple-400 bg-purple-100 text-purple-900'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:bg-purple-50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3">
                      {isSubmitted && (
                        option.id === memory.correctAnswerId ? (
                          <CheckCircle size={18} className="text-green-600 flex-shrink-0" />
                        ) : option.id === selectedAnswer ? (
                          <XCircle size={18} className="text-red-600 flex-shrink-0" />
                        ) : null
                      )}
                      <span>{option.text}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Feedback e botões de ação */}
            {!isSubmitted ? (
              <motion.button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                whileHover={selectedAnswer ? { scale: 1.05 } : {}}
                whileTap={selectedAnswer ? { scale: 0.95 } : {}}
                className={`
                  w-full py-3 rounded-lg font-bold text-white
                  transition-all duration-200
                  ${
                    selectedAnswer
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 cursor-pointer hover:shadow-lg'
                      : 'bg-gray-300 cursor-not-allowed'
                  }
                `}
              >
                Conferir Resposta
              </motion.button>
            ) : isCorrect ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center py-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="mb-4 text-6xl"
                >
                  ✨
                </motion.div>
                <h4 className="text-xl font-bold text-green-600 mb-2">
                  Parabéns! Acertou!
                </h4>
                <p className="text-sm text-gray-600">
                  {memory.title} foi desbloqueado! 🎉
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="text-center py-4">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 text-5xl"
                  >
                    😅
                  </motion.div>
                  <h4 className="text-lg font-bold text-red-600 mb-1">
                    Quase lá!
                  </h4>
                  <p className="text-sm text-gray-600">
                    A resposta correta foi destacada. Tente novamente!
                  </p>
                </div>
                <motion.button
                  onClick={handleTryAgain}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 rounded-lg font-bold text-purple-600 bg-purple-100 hover:bg-purple-200 transition-colors"
                >
                  Tentar Novamente
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Estilo CSS para animação de agitação */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </>
  );
}
