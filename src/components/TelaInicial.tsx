import { motion } from 'motion/react';
import { Button } from './Button';
import { Sparkles, Heart, Star, Cloud } from 'lucide-react';

interface TelaInicialProps {
  onNext: () => void;
}

export function TelaInicial({ onNext }: TelaInicialProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Ícones decorativos */}
      <motion.div
        className="absolute top-20 left-20 pointer-events-none"
        animate={{ rotate: 360, y: [0, -10, 0] }}
        transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, y: { duration: 3, repeat: Infinity } }}
      >
        <Sparkles size={40} className="text-[#fff9e6]/40" style={{ filter: 'drop-shadow(0 0 8px rgba(255, 249, 230, 0.4))' }} />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 right-20 pointer-events-none"
        animate={{ rotate: -360, y: [0, 10, 0] }}
        transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, y: { duration: 4, repeat: Infinity } }}
      >
        <Heart size={36} className="text-[#f7d4e0]/40" style={{ filter: 'drop-shadow(0 0 8px rgba(247, 212, 224, 0.4))' }} />
      </motion.div>

      {/* Brilho central */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255, 249, 230, 0.3), transparent 60%)',
            filter: 'blur(60px)'
          }}
        />
      </div>

      {/* Conteúdo principal */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-8 max-w-4xl relative z-10"
      >
        {/* Título */}
        <motion.h1
          className="text-6xl text-[#fff9e6] flex flex-col items-center gap-4"
          style={{ 
            textShadow: '0 0 30px rgba(255, 249, 230, 0.5)',
            letterSpacing: '1px'
          }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Sparkles size={48} className="text-[#ffe6b3]" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 230, 179, 0.6))' }} />
          Encerramento da
          <br />
          Catequese 2025
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          className="text-2xl text-[#e0d4f7]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          style={{ textShadow: '0 0 15px rgba(224, 212, 247, 0.4)' }}
        >
          Um ano de fé e alegria
        </motion.p>

        {/* Frase bíblica */}
        <motion.div
          className="bg-[#1a1a24]/60 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#fff9e6]/20"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{ boxShadow: '0 0 20px rgba(255, 249, 230, 0.2)' }}
        >
          <p className="text-xl text-[#d4e4f7] italic leading-relaxed">
            "Deixai vir a mim as criancinhas, e não as impeçais,
            <br />
            porque delas é o Reino dos Céus."
          </p>
          <p className="text-sm text-[#fff9e6]/60 mt-4">
            Mateus 19:14
          </p>
        </motion.div>

        {/* Botão */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="pt-8"
        >
          <Button onClick={onNext} size="large">
            <Sparkles size={20} className="inline mr-2 mb-1" />
            Iniciar
            <Sparkles size={20} className="inline ml-2 mb-1" />
          </Button>
        </motion.div>
      </motion.div>

      {/* Decoração inferior */}
      <motion.div
        className="absolute bottom-8 flex gap-8 items-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <Cloud className="text-[#e0d4f7]" size={24} />
        <Sparkles className="text-[#fff9e6]" size={24} />
        <Heart className="text-[#d4e4f7]" size={24} />
        <Star className="text-[#e0d4f7]" size={24} />
      </motion.div>
    </div>
  );
}