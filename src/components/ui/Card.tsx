'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  glow = false,
  onClick
}) => {
  const baseClasses = 'relative bg-dark-surface border border-dark-border rounded-xl p-6 transition-all duration-300';
  const interactiveClasses = hover ? 'cursor-pointer hover:border-neon-purple hover:shadow-lg hover:shadow-neon-purple/20' : '';
  const glowClasses = glow ? 'shadow-lg shadow-neon-blue/20 border-neon-blue/50' : '';

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    hover: hover ? { 
      scale: 1.02,
      boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)'
    } : {}
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover={hover ? "hover" : undefined}
      transition={{ duration: 0.2 }}
      className={`${baseClasses} ${interactiveClasses} ${glowClasses} ${className}`}
      onClick={onClick}
    >
      {/* Efeito de grid de fundo */}
      <div className="absolute inset-0 opacity-5 rounded-xl"
           style={{
             backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)',
             backgroundSize: '20px 20px'
           }}>
      </div>
      
      {/* Conteúdo */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default Card;
