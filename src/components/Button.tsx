import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'large';
}

export function Button({ children, onClick, variant = 'primary', size = 'default' }: ButtonProps) {
  const isPrimary = variant === 'primary';
  const isLarge = size === 'large';
  
  return (
    <motion.button
      onClick={onClick}
      className={`
        ${isLarge ? 'px-12 py-5 text-xl' : 'px-8 py-3 text-lg'}
        rounded-2xl
        transition-all duration-300
        ${isPrimary 
          ? 'bg-gradient-to-r from-[#fff9e6] to-[#ffe6b3] text-[#2a2a35] shadow-[0_0_20px_rgba(255,249,230,0.4)]' 
          : 'bg-[#2a2a35] text-[#fff9e6] border-2 border-[#fff9e6]/30 shadow-[0_0_15px_rgba(255,249,230,0.2)]'
        }
      `}
      whileHover={{ 
        scale: 1.05,
        boxShadow: isPrimary 
          ? '0 0 30px rgba(255, 249, 230, 0.6)' 
          : '0 0 25px rgba(255, 249, 230, 0.4)'
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}
