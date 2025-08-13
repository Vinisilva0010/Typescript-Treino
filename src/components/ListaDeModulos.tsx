'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Trophy, Lock } from 'lucide-react';
import { LearningModule } from '@/types';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

interface ListaDeModulosProps {
  modules: LearningModule[];
  userProgress?: Record<string, { completed: boolean; score: number }>;
  onModuleSelect: (module: LearningModule) => void;
  completedModules?: string[];
}

const ListaDeModulos: React.FC<ListaDeModulosProps> = ({
  modules,
  userProgress = {},
  onModuleSelect,
  completedModules = []
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-neon-green';
      case 'intermediate': return 'text-neon-blue';
      case 'advanced': return 'text-neon-purple';
      default: return 'text-gray-400';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Iniciante';
      case 'intermediate': return 'Intermediário';
      case 'advanced': return 'Avançado';
      default: return difficulty;
    }
  };

  const isModuleLocked = (module: LearningModule) => {
    return module.prerequisites.some(prereq => !completedModules.includes(prereq));
  };

  const getModuleProgress = (moduleId: string) => {
    const progress = userProgress[moduleId];
    if (!progress) return 0;
    return progress.completed ? 100 : progress.score || 0;
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-cyber font-bold bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
          Módulos de Aprendizado
        </h2>
        <p className="text-gray-400">
          Escolha um módulo para começar sua jornada no TypeScript
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.sort((a, b) => a.order - b.order).map((module, index) => {
          const isLocked = isModuleLocked(module);
          const isCompleted = completedModules.includes(module.id);
          const progress = getModuleProgress(module.id);

          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card
                hover={!isLocked}
                glow={isCompleted}
                onClick={() => !isLocked && onModuleSelect(module)}
                className={`h-full ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{module.icon}</div>
                      <div>
                        <h3 className="font-cyber font-semibold text-lg text-white">
                          {module.title}
                        </h3>
                        <span className={`text-sm font-medium ${getDifficultyColor(module.difficulty)}`}>
                          {getDifficultyLabel(module.difficulty)}
                        </span>
                      </div>
                    </div>
                    
                    {isLocked && (
                      <Lock className="text-gray-500" size={20} />
                    )}
                    
                    {isCompleted && (
                      <Trophy className="text-neon-green" size={20} />
                    )}
                  </div>

                  {/* Descrição */}
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {module.description}
                  </p>

                  {/* Informações do módulo */}
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{module.estimatedTime} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{module.quiz.questions.length} questões</span>
                    </div>
                  </div>

                  {/* Progresso */}
                  {progress > 0 && (
                    <ProgressBar
                      progress={progress}
                      size="sm"
                      color={isCompleted ? 'green' : 'blue'}
                      animated={false}
                      showPercentage={false}
                    />
                  )}

                  {/* Pré-requisitos */}
                  {module.prerequisites.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-xs text-gray-500 font-cyber">
                        Pré-requisitos:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {module.prerequisites.map(prereq => {
                          const prereqModule = modules.find(m => m.id === prereq);
                          const isPrereqCompleted = completedModules.includes(prereq);
                          
                          return (
                            <span
                              key={prereq}
                              className={`text-xs px-2 py-1 rounded-full border ${
                                isPrereqCompleted
                                  ? 'bg-neon-green/10 border-neon-green text-neon-green'
                                  : 'bg-red-500/10 border-red-500 text-red-400'
                              }`}
                            >
                              {prereqModule?.title || prereq}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ListaDeModulos;
