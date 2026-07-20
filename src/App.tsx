/**
 * App.tsx
 * Componente raiz da aplicação
 * Integra o contexto global, player de áudio e a jornada de memórias
 */

import React from 'react';
import { MemoriesProvider } from './contexts/MemoriesContext';
import { Journey } from './components/Journey';
import { AudioPlayer } from './components/AudioPlayer';

function App() {
  return (
    <MemoriesProvider>
      {/* Player de áudio global no header */}
      {/* 
        TODO: Adicione o arquivo de áudio em /public/audio/bts-into-the-sun.mp3
        Ou substitua a songUrl pelo link de um arquivo hospedado externamente
      */}
      <AudioPlayer songUrl="/audio/bts-into-the-sun.mp3" />

      {/* Jornada principal das memórias */}
      <Journey />
    </MemoriesProvider>
  );
}

export default App;
