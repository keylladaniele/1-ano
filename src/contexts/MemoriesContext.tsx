/**
 * contexts/MemoriesContext.tsx
 * Contexto global para gerenciar estado das memórias desbloqueadas
 * Utiliza localStorage para persistência entre sessões
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { MemoriesContextType, Memory } from '../types/index';

// Inicializa o contexto com valores padrão
const MemoriesContext = createContext<MemoriesContextType | undefined>(
  undefined
);

// Provider component
export function MemoriesProvider({ children }: { children: ReactNode }) {
  const [unlockedMemories, setUnlockedMemories] = useState<Set<number>>(
    new Set()
  );
  const [currentMemory, setCurrentMemory] = useState<Memory | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Carrega as memórias desbloqueadas do localStorage na inicialização
  useEffect(() => {
    const savedUnlocked = localStorage.getItem('unlockedMemories');
    if (savedUnlocked) {
      try {
        const parsed = JSON.parse(savedUnlocked);
        setUnlockedMemories(new Set(parsed));
      } catch (error) {
        console.warn('Erro ao recuperar memórias do localStorage:', error);
      }
    }
  }, []);

  // Salva as memórias desbloqueadas no localStorage sempre que mudam
  useEffect(() => {
    localStorage.setItem('unlockedMemories', JSON.stringify(Array.from(unlockedMemories)));
  }, [unlockedMemories]);

  const unlockMemory = (phase: number) => {
    setUnlockedMemories((prev) => new Set(prev).add(phase));
  };

  const openModal = (memory: Memory) => {
    setCurrentMemory(memory);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Aguarda a animação de fechamento antes de limpar o estado
    setTimeout(() => setCurrentMemory(null), 300);
  };

  const unlockedCount = unlockedMemories.size;

  const value: MemoriesContextType = {
    unlockedMemories,
    currentMemory,
    isModalOpen,
    unlockedCount,
    unlockMemory,
    openModal,
    closeModal,
  };

  return (
    <MemoriesContext.Provider value={value}>
      {children}
    </MemoriesContext.Provider>
  );
}

/**
 * Hook customizado para acessar o contexto de memórias
 * Use em qualquer componente dentro de <MemoriesProvider>
 */
export function useMemories(): MemoriesContextType {
  const context = useContext(MemoriesContext);
  if (context === undefined) {
    throw new Error(
      'useMemories deve ser usado dentro de um MemoriesProvider'
    );
  }
  return context;
}
