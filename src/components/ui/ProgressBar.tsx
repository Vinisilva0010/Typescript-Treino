'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'purple' | 'blue' | 'green' | 'gradient';
  animated?: boolean;
  label?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  showPercentage = true,
  size = 'md',
  color = 'gradient',
  animated = true,
  label
}) => {
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const colorClasses = {
    purple: 'from-neon-purple to-glow-purple',
    blue: 'from-neon-blue to-glow-blue',
    green: 'from-neon-green to-glow-green',
    gradient: 'from-neon-purple via-neon-blue to-neon-green'
  };

  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="w-full">
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {label && (
            <span className="text-sm font-cyber text-gray-300">{label}</span>
          )}
          {showPercentage && (
            <span className="text-sm font-cyber text-neon-blue">
              {Math.round(clampedProgress)}%
            </span>
          )}
        </div>
      )}
      
      <div className={`w-full bg-dark-border rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <motion.div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full relative`}
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ 
            duration: animated ? 0.8 : 0,
            ease: "easeOut"
          }}
        >
          {/* Efeito de brilho animado */}
          {animated && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['0%', '100%'] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          )}
          
          {/* Efeito de glow */}
          <div className="absolute inset-0 rounded-full shadow-lg opacity-60"
               style={{
                 boxShadow: `0 0 10px currentColor, inset 0 1px 0 rgba(255,255,255,0.2)`
               }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default ProgressBar;
