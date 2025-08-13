'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Award, Target, Zap, Crown, Shield, Gem } from 'lucide-react';
import { User, Badge } from '@/types';
import Card from './ui/Card';
import ProgressBar from './ui/ProgressBar';

interface SistemaDePontuacaoProps {
  user: User | null;
  onBadgeClick?: (badge: Badge) => void;
}

const SistemaDePontuacao: React.FC<SistemaDePontuacaoProps> = ({
  user,
  onBadgeClick
}) => {
  if (!user) return null;

  const getNextLevelXP = (level: number) => {
    return level * 1000; // 1000 pontos por nível
  };

  const getCurrentLevelProgress = () => {
    const currentLevelXP = (user.level - 1) * 1000;
    const nextLevelXP = getNextLevelXP(user.level);
    const progress = ((user.totalPoints - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    return Math.max(0, Math.min(100, progress));
  };

  const getRarityColor = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common': return 'border-gray-400 text-gray-400';
      case 'rare': return 'border-neon-blue text-neon-blue';
      case 'epic': return 'border-neon-purple text-neon-purple';
      case 'legendary': return 'border-neon-green text-neon-green';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getRarityLabel = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common': return 'Comum';
      case 'rare': return 'Raro';
      case 'epic': return 'Épico';
      case 'legendary': return 'Lendário';
      default: return rarity;
    }
  };

  const getRarityIcon = (rarity: Badge['rarity']) => {
    switch (rarity) {
      case 'common': return <Star size={16} />;
      case 'rare': return <Shield size={16} />;
      case 'epic': return <Crown size={16} />;
      case 'legendary': return <Gem size={16} />;
      default: return <Star size={16} />;
    }
  };

  const getLevelTitle = (level: number) => {
    if (level >= 20) return 'TypeScript Master';
    if (level >= 15) return 'Senior Developer';
    if (level >= 10) return 'Advanced Coder';
    if (level >= 5) return 'Intermediate';
    return 'Beginner';
  };

  const getLevelIcon = (level: number) => {
    if (level >= 20) return <Crown className="text-neon-green" size={24} />;
    if (level >= 15) return <Gem className="text-neon-purple" size={24} />;
    if (level >= 10) return <Shield className="text-neon-blue" size={24} />;
    if (level >= 5) return <Award className="text-yellow-500" size={24} />;
    return <Target className="text-gray-400" size={24} />;
  };

  return (
    <div className="space-y-6">
      {/* Perfil do Usuário */}
      <Card glow className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          {getLevelIcon(user.level)}
          <div>
            <h2 className="text-2xl font-cyber font-bold text-white">
              {user.name}
            </h2>
            <p className="text-neon-blue font-cyber">
              {getLevelTitle(user.level)} • Nível {user.level}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Progresso para o Próximo Nível</span>
            <span className="text-neon-purple font-cyber">
              {user.totalPoints} / {getNextLevelXP(user.level)} XP
            </span>
          </div>
          <ProgressBar
            progress={getCurrentLevelProgress()}
            color="gradient"
            size="lg"
            animated
            showPercentage={false}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="text-center">
            <div className="text-2xl font-cyber font-bold text-neon-purple">
              {user.totalPoints}
            </div>
            <div className="text-xs text-gray-400">Total de XP</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-cyber font-bold text-neon-blue">
              {user.badges.length}
            </div>
            <div className="text-xs text-gray-400">Badges</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-cyber font-bold text-neon-green">
              {user.completedModules.length}
            </div>
            <div className="text-xs text-gray-400">Módulos</div>
          </div>
        </div>
      </Card>

      {/* Badges Conquistados */}
      {user.badges.length > 0 && (
        <Card>
          <div className="space-y-4">
            <h3 className="text-xl font-cyber font-bold text-white flex items-center gap-2">
              <Trophy className="text-neon-green" size={24} />
              Badges Conquistados
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {user.badges.map((badge) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`
                    p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-lg
                    ${getRarityColor(badge.rarity)}
                  `}
                  style={{
                    boxShadow: `0 0 20px ${
                      badge.rarity === 'legendary' ? '#10b981' :
                      badge.rarity === 'epic' ? '#8b5cf6' :
                      badge.rarity === 'rare' ? '#06b6d4' : 'transparent'
                    }20`
                  }}
                  onClick={() => onBadgeClick?.(badge)}
                >
                  <div className="text-center space-y-2">
                    <div className="text-3xl">{badge.icon}</div>
                    <div>
                      <h4 className="font-cyber font-semibold text-sm">
                        {badge.name}
                      </h4>
                      <div className="flex items-center justify-center gap-1 text-xs">
                        {getRarityIcon(badge.rarity)}
                        <span>{getRarityLabel(badge.rarity)}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-2">
                      {badge.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Estatísticas de Progresso */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-xl font-cyber font-bold text-white flex items-center gap-2">
            <Zap className="text-neon-blue" size={24} />
            Estatísticas
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sequência de Estudos */}
            <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Sequência Atual</span>
                <span className="text-neon-green font-cyber font-bold">
                  {user.progress.streak} dias
                </span>
              </div>
              <ProgressBar
                progress={Math.min(100, (user.progress.streak / 30) * 100)}
                color="green"
                size="sm"
                showPercentage={false}
              />
              <div className="text-xs text-gray-500 mt-1">
                Meta: 30 dias consecutivos
              </div>
            </div>

            {/* Módulos Completados */}
            <div className="bg-dark-bg rounded-lg p-4 border border-dark-border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Conclusão de Módulos</span>
                <span className="text-neon-purple font-cyber font-bold">
                  {user.completedModules.length}/10
                </span>
              </div>
              <ProgressBar
                progress={(user.completedModules.length / 10) * 100}
                color="purple"
                size="sm"
                showPercentage={false}
              />
              <div className="text-xs text-gray-500 mt-1">
                Todos os módulos de TypeScript
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Próximos Objetivos */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-xl font-cyber font-bold text-white flex items-center gap-2">
            <Target className="text-neon-blue" size={24} />
            Próximos Objetivos
          </h3>

          <div className="space-y-3">
            {user.level < 5 && (
              <div className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg border border-dark-border">
                <Award className="text-yellow-500" size={20} />
                <div className="flex-1">
                  <div className="font-cyber font-medium text-white">
                    Alcançar Nível 5
                  </div>
                  <div className="text-xs text-gray-400">
                    Desbloqueie o título "Intermediate"
                  </div>
                </div>
                <div className="text-sm text-neon-blue font-cyber">
                  {5000 - user.totalPoints} XP restantes
                </div>
              </div>
            )}

            {user.progress.streak < 7 && (
              <div className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg border border-dark-border">
                <Zap className="text-neon-green" size={20} />
                <div className="flex-1">
                  <div className="font-cyber font-medium text-white">
                    Sequência de 7 Dias
                  </div>
                  <div className="text-xs text-gray-400">
                    Estude por 7 dias consecutivos
                  </div>
                </div>
                <div className="text-sm text-neon-green font-cyber">
                  {7 - user.progress.streak} dias restantes
                </div>
              </div>
            )}

            {user.badges.length < 5 && (
              <div className="flex items-center gap-3 p-3 bg-dark-bg rounded-lg border border-dark-border">
                <Trophy className="text-neon-purple" size={20} />
                <div className="flex-1">
                  <div className="font-cyber font-medium text-white">
                    Coletar 5 Badges
                  </div>
                  <div className="text-xs text-gray-400">
                    Complete mais módulos e desafios
                  </div>
                </div>
                <div className="text-sm text-neon-purple font-cyber">
                  {5 - user.badges.length} badges restantes
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SistemaDePontuacao;
