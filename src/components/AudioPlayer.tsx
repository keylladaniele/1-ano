/**
 * components/AudioPlayer.tsx
 * Componente global para reproduzir "Into the Sun" do BTS de forma discreta
 * Implementa um controle de play/pause no header com animação sutil
 */

import React, { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface AudioPlayerProps {
  songUrl?: string;
}

export function AudioPlayer({ songUrl = '/audio/bts-into-the-sun.mp3' }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3); // Volume padrão: 30% para ser discreto

  // Atualiza o volume do áudio
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Tenta iniciar a música automaticamente ao carregar a página e na primeira interação
  useEffect(() => {
    if (!audioRef.current) return;

    const tryPlay = () => {
      audioRef.current?.play().then(() => {
        setIsPlaying(true);
        // Se tocou com sucesso, podemos remover os listeners
        window.removeEventListener('click', tryPlay);
        window.removeEventListener('keydown', tryPlay);
        window.removeEventListener('touchstart', tryPlay);
      }).catch((error) => {
        console.warn('O navegador bloqueou o autoplay da música:', error);
        setIsPlaying(false);
      });
    };

    // Tenta tocar logo de cara
    tryPlay();

    // Adiciona listeners para tocar na primeira interação do usuário (clique, toque ou teclado)
    window.addEventListener('click', tryPlay);
    window.addEventListener('keydown', tryPlay);
    window.addEventListener('touchstart', tryPlay);

    return () => {
      window.removeEventListener('click', tryPlay);
      window.removeEventListener('keydown', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
    };
  }, []);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        // Faz o áudio tocar em loop
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch((error) => {
          console.warn('Erro ao reproduzir áudio:', error);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnded = () => {
    // Reinicia o áudio para tocar em loop contínuo
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {
        // Silencia erro se o navegador bloquear autoplay
      });
    }
  };

  return (
    <>
      {/* Elemento de áudio invisível */}
      <audio
        ref={audioRef}
        src={songUrl}
        autoPlay
        onEnded={handleAudioEnded}
        onError={(error) => {
          console.warn('Erro ao carregar áudio:', error);
          console.info(
            'TODO: Certifique-se de que o arquivo está em /public/audio/bts-into-the-sun.mp3'
          );
        }}
      />

      {/* Botão de áudio no header */}
      <motion.button
        onClick={togglePlayPause}
        className="fixed top-6 right-6 z-50 p-4 bg-white/80 backdrop-blur-sm text-picnic-accent rounded-full shadow-[0_4px_20px_rgba(190,24,93,0.15)] hover:bg-picnic-pink transition-colors flex items-center gap-3 border border-pink-100 focus:outline-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 1.5, repeat: isPlaying ? Infinity : 0 }}
        >
          <Music className="w-5 h-5" />
        </motion.div>
        
        <span className="text-sm font-semibold tracking-wide">Into the sun</span>
        
        {isPlaying ? (
          <Volume2 className="w-4 h-4 ml-1" />
        ) : (
          <VolumeX className="w-4 h-4 ml-1" />
        )}
      </motion.button>
    </>
  );
}
