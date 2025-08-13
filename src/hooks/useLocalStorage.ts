'use client';

import { useState, useEffect } from 'react';

type SetValue<T> = T | ((val: T) => T);

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: SetValue<T>) => void] {
  // Estado para armazenar nosso valor
  // Passe a função de estado inicial para useState para que a lógica seja executada apenas uma vez
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      // Obtém do localStorage por chave
      const item = window.localStorage.getItem(key);
      // Analisa o JSON armazenado ou se nenhum retorna initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // Se erro também retorna initialValue
      console.log(error);
      return initialValue;
    }
  });

  // Retorna uma versão envolvida da função setState que persiste o novo valor no localStorage
  const setValue = (value: SetValue<T>) => {
    try {
      // Permite que value seja uma função para que tenhamos a mesma API que useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Salva no estado
      setStoredValue(valueToStore);
      // Salva no localStorage
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      // Uma implementação mais avançada manipularia o caso de erro
      console.log(error);
    }
  };

  return [storedValue, setValue];
}

// Hook customizado para progresso do usuário
export function useUserProgress() {
  const [userProgress, setUserProgress] = useLocalStorage('typescript-mastery-progress', {
    completedModules: [],
    moduleProgress: {},
    totalPoints: 0,
    level: 1,
    badges: [],
    streak: 0,
    lastStudyDate: null
  });

  const addCompletedModule = (moduleId: string, score: number, timeSpent: number) => {
    setUserProgress(prev => {
      const newProgress = { ...prev };
      
      // Adiciona módulo aos completados se não estiver já
      if (!newProgress.completedModules.includes(moduleId)) {
        newProgress.completedModules.push(moduleId);
      }
      
      // Atualiza progresso do módulo
      newProgress.moduleProgress[moduleId] = {
        moduleId,
        completed: true,
        score,
        timeSpent,
        questionsAnswered: 0, // Seria calculado baseado no quiz
        correctAnswers: 0,    // Seria calculado baseado no quiz
        lastAccessed: new Date()
      };
      
      // Adiciona pontos baseado na pontuação
      const points = Math.round(score * 10); // 100% = 1000 pontos
      newProgress.totalPoints += points;
      
      // Calcula novo nível
      newProgress.level = Math.floor(newProgress.totalPoints / 1000) + 1;
      
      // Atualiza sequência de estudos
      const today = new Date().toDateString();
      const lastStudy = newProgress.lastStudyDate ? new Date(newProgress.lastStudyDate).toDateString() : null;
      
      if (lastStudy !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (lastStudy === yesterday.toDateString()) {
          newProgress.streak += 1;
        } else if (lastStudy !== today) {
          newProgress.streak = 1;
        }
        
        newProgress.lastStudyDate = new Date();
      }
      
      return newProgress;
    });
  };

  const addBadge = (badge: any) => {
    setUserProgress(prev => {
      if (prev.badges.find(b => b.id === badge.id)) {
        return prev; // Badge já existe
      }
      
      return {
        ...prev,
        badges: [...prev.badges, { ...badge, unlockedAt: new Date() }]
      };
    });
  };

  const resetProgress = () => {
    setUserProgress({
      completedModules: [],
      moduleProgress: {},
      totalPoints: 0,
      level: 1,
      badges: [],
      streak: 0,
      lastStudyDate: null
    });
  };

  return {
    userProgress,
    addCompletedModule,
    addBadge,
    resetProgress,
    setUserProgress
  };
}
