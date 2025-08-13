'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, User, Menu, X } from 'lucide-react';
import { LearningModule, User as UserType } from '@/types';
import typescriptModules from '@/data/modules';
import { useUserProgress } from '@/hooks/useLocalStorage';
import ListaDeModulos from '@/components/ListaDeModulos';
import ModuloDetalhe from '@/components/ModuloDetalhe';
import SistemaDePontuacao from '@/components/SistemaDePontuacao';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

type ViewType = 'modules' | 'module-detail' | 'profile';

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewType>('modules');
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [user, setUser] = useState<UserType | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const { userProgress, addCompletedModule, addBadge } = useUserProgress();

  // Inicializa usuário baseado no progresso local
  useEffect(() => {
    setUser({
      id: 'user-1',
      name: 'TypeScript Ninja',
      totalPoints: userProgress.totalPoints,
      level: userProgress.level,
      badges: userProgress.badges,
      completedModules: userProgress.completedModules,
      progress: {
        currentModule: null,
        moduleProgress: userProgress.moduleProgress,
        streak: userProgress.streak,
        lastStudyDate: userProgress.lastStudyDate
      }
    });
  }, [userProgress]);

  const handleModuleSelect = (module: LearningModule) => {
    setSelectedModule(module);
    setCurrentView('module-detail');
    setSidebarOpen(false);
  };

  const handleModuleComplete = (score: number, timeSpent: number) => {
    if (!selectedModule) return;
    
    addCompletedModule(selectedModule.id, score, timeSpent);
    
    // Adiciona badges baseado na performance
    const badges = [];
    
    if (score === 100) {
      badges.push({
        id: `perfect-${selectedModule.id}`,
        name: 'Pontuação Perfeita',
        description: `Acertou 100% no módulo ${selectedModule.title}`,
        icon: '🎯',
        rarity: 'epic' as const
      });
    } else if (score >= 90) {
      badges.push({
        id: `excellent-${selectedModule.id}`,
        name: 'Excelente',
        description: `Pontuação excelente no módulo ${selectedModule.title}`,
        icon: '⭐',
        rarity: 'rare' as const
      });
    }
    
    if (selectedModule.difficulty === 'advanced' && score >= 80) {
      badges.push({
        id: `advanced-master-${selectedModule.id}`,
        name: 'Mestre Avançado',
        description: 'Completou um módulo avançado com sucesso',
        icon: '🏆',
        rarity: 'legendary' as const
      });
    }
    
    // Adiciona badges
    badges.forEach(badge => addBadge(badge));
    
    // Volta para lista de módulos
    setCurrentView('modules');
    setSelectedModule(null);
  };

  const handleBackToModules = () => {
    setCurrentView('modules');
    setSelectedModule(null);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const navigateToProfile = () => {
    setCurrentView('profile');
    setSidebarOpen(false);
  };

  const navigateToModules = () => {
    setCurrentView('modules');
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark-surface/80 backdrop-blur-md border-b border-dark-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="relative">
                <Code className="text-neon-purple" size={32} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-xl font-cyber font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
                  TypeScript Mastery
                </h1>
                <p className="text-xs text-gray-400">Dark Punk Edition</p>
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              {user && (
                <div className="hidden md:flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-cyber text-white">{user.name}</div>
                    <div className="text-xs text-neon-blue">Nível {user.level} • {user.totalPoints} XP</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={navigateToProfile}
                    className="text-neon-purple"
                  >
                    <User size={20} />
                  </Button>
                </div>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebar}
                className="md:hidden"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-80 bg-dark-surface border-l border-dark-border z-50 md:hidden"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-cyber font-bold text-white">Menu</h2>
                  <Button variant="ghost" size="sm" onClick={toggleSidebar}>
                    <X size={20} />
                  </Button>
                </div>
                
                {user && (
                  <Card className="text-center space-y-2">
                    <div className="text-sm font-cyber text-white">{user.name}</div>
                    <div className="text-xs text-neon-blue">Nível {user.level} • {user.totalPoints} XP</div>
                  </Card>
                )}
                
                <div className="space-y-2">
                  <Button
                    variant={currentView === 'modules' ? 'primary' : 'ghost'}
                    size="lg"
                    onClick={navigateToModules}
                    className="w-full justify-start"
                  >
                    <Code size={20} />
                    Módulos
                  </Button>
                  
                  <Button
                    variant={currentView === 'profile' ? 'primary' : 'ghost'}
                    size="lg"
                    onClick={navigateToProfile}
                    className="w-full justify-start"
                  >
                    <User size={20} />
                    Perfil
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {currentView === 'modules' && (
            <motion.div
              key="modules"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ListaDeModulos
                modules={typescriptModules}
                userProgress={userProgress.moduleProgress}
                onModuleSelect={handleModuleSelect}
                completedModules={userProgress.completedModules}
              />
            </motion.div>
          )}

          {currentView === 'module-detail' && selectedModule && (
            <motion.div
              key="module-detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ModuloDetalhe
                module={selectedModule}
                onBack={handleBackToModules}
                onComplete={handleModuleComplete}
                userProgress={userProgress.moduleProgress[selectedModule.id]}
              />
            </motion.div>
          )}

          {currentView === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-3xl font-cyber font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
                    Seu Perfil
                  </h2>
                  <p className="text-gray-400">
                    Acompanhe seu progresso e conquistas
                  </p>
                </div>
                
                <SistemaDePontuacao user={user} />
                
                <div className="text-center">
                  <Button
                    variant="secondary"
                    onClick={navigateToModules}
                  >
                    <Code size={20} />
                    Voltar aos Módulos
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-border bg-dark-surface/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <p className="text-gray-400 text-sm">
              © 2024 TypeScript Mastery | Desenvolvido por Vinicius da silva pontual
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
              <span>Next.js 14</span>
              <span>•</span>
              <span>TypeScript</span>
              <span>•</span>
              <span>TailwindCSS</span>
              <span>•</span>
              <span>PWA Ready</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
