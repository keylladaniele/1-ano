/**
 * components/FinalSurprise.tsx
 * Componente especial exibido quando todas as 8 memórias são desbloqueadas
 * Inclui: Carta de amor animada e carrossel de fotos
 * Usa Dialog do shadcn/ui e Framer Motion para animações fluidas
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { finalLoveLetterConfig, photoCarouselConfig } from '../data/memories';

export function FinalSurprise() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const handlePreviousPhoto = () => {
    setCurrentPhotoIndex((prev) =>
      prev === 0 ? photoCarouselConfig.length - 1 : prev - 1
    );
  };

  const handleNextPhoto = () => {
    setCurrentPhotoIndex(
      (prev) => (prev + 1) % photoCarouselConfig.length
    );
  };

  const currentPhoto = photoCarouselConfig[currentPhotoIndex];

  return (
    <>
      {/* Botão pulsante para abrir a carta */}
      <motion.div className="flex justify-center">
        <motion.button
          onClick={() => setIsOpen(true)}
          animate={{
            scale: [1, 1.08, 1],
            boxShadow: [
              '0 0 0 0 rgba(236, 72, 153, 0.5)',
              '0 0 0 20px rgba(236, 72, 153, 0)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop',
          }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-400 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />
          <div className="relative px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold rounded-full hover:shadow-2xl transition-shadow cursor-pointer flex items-center gap-3">
            <Heart size={24} className="animate-pulse" />
            <span>Abrir Carta de Amor</span>
            <Heart size={24} className="animate-pulse" />
          </div>
        </motion.button>
      </motion.div>

      {/* Modal com a carta de amor */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-sm border-2 border-pink-200 bg-gradient-to-br from-white via-pink-50 to-rose-50 shadow-2xl">
          {/* Header */}
          <DialogHeader>
            <motion.div
              className="text-center space-y-2"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl text-center"
              >
                💌
              </motion.div>
              <DialogTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600">
                {finalLoveLetterConfig.title}
              </DialogTitle>
              <p className="text-sm text-gray-600">
                {finalLoveLetterConfig.subtitle}
              </p>
            </motion.div>
          </DialogHeader>

          {/* Conteúdo da carta */}
          <motion.div
            className="space-y-8 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Texto da carta com formatação poética */}
            <div className="space-y-6">
              {finalLoveLetterConfig.content
                .split('\n\n')
                .map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + idx * 0.1,
                    }}
                    className={`
                      text-gray-800 leading-relaxed
                      ${
                        paragraph.includes('Meu Davi')
                          ? 'text-lg font-semibold text-pink-700'
                          : ''
                      }
                      ${
                        paragraph.includes('Com todo meu coração')
                          ? 'text-right font-serif text-pink-700 italic'
                          : ''
                      }
                    `}
                  >
                    {paragraph}
                  </motion.p>
                ))}
            </div>

            {/* Carrossel de fotos */}
            <motion.div
              className="pt-8 border-t border-pink-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <h3 className="text-center font-bold text-gray-800 mb-6 text-lg">
                ✨ Nossos Momentos ✨
              </h3>

              <div className="space-y-4">
                {/* Foto atual */}
                <motion.div
                  className="relative w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-purple-200 to-pink-200 border-4 border-white shadow-xl"
                  key={currentPhotoIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* TODO: Substitua o path da imagem pelo path real */}
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    className="w-full h-full object-cover relative z-10"
                    onError={(e) => {
                      // Fallback se a imagem não existir
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />

                  {/* Placeholder quando a imagem não carrega */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-300 to-pink-300">
                    <div className="text-center">
                      <Heart size={48} className="text-white/60 mx-auto mb-2" />
                      <p className="text-white font-bold text-sm">
                        {currentPhoto.caption}
                      </p>
                      <p className="text-xs text-white/70 mt-2">
                        (Adicione a imagem em: {currentPhoto.src})
                      </p>
                    </div>
                  </div>

                  {/* Índice da foto */}
                  <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {currentPhotoIndex + 1}/{photoCarouselConfig.length}
                  </div>
                </motion.div>

                {/* Legenda da foto */}
                {currentPhoto.caption ? (
                  <motion.p
                    key={`caption-${currentPhotoIndex}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-center text-gray-700 font-medium text-lg"
                  >
                    {currentPhoto.caption}
                  </motion.p>
                ) : null}

                {/* Controles do carrossel */}
                <div className="flex items-center justify-center gap-4 mt-6">
                  <motion.button
                    onClick={handlePreviousPhoto}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 text-white hover:shadow-lg transition-shadow"
                    aria-label="Foto anterior"
                  >
                    <ChevronLeft size={24} />
                  </motion.button>

                  {/* Indicadores de foto */}
                  <div className="flex gap-2">
                    {photoCarouselConfig.map((_, idx) => (
                      <motion.button
                        key={idx}
                        onClick={() => setCurrentPhotoIndex(idx)}
                        animate={{
                          scale: idx === currentPhotoIndex ? 1.3 : 1,
                          backgroundColor:
                            idx === currentPhotoIndex
                              ? 'rgba(236, 72, 153, 1)'
                              : 'rgba(196, 181, 253, 0.6)',
                        }}
                        className="w-3 h-3 rounded-full"
                        aria-label={`Ir para foto ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <motion.button
                    onClick={handleNextPhoto}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 text-white hover:shadow-lg transition-shadow"
                    aria-label="Próxima foto"
                  >
                    <ChevronRight size={24} />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Mensagem final */}
            <motion.div
              className="text-center py-6 bg-gradient-to-r from-pink-100 to-red-100 rounded-xl border-2 border-pink-200"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <p className="text-sm text-gray-700 font-medium">
                💙 Feliz 1 Ano Juntos, Davi! 💙
              </p>
              <p className="text-xs text-gray-600 mt-2">
                Que tenhamos infinitos anos mais cheios de risadas, bolos caseiros,
                aventuras de Chorão e anime.
              </p>
            </motion.div>
          </motion.div>
        </DialogContent>
      </Dialog>
    </>
  );
}
