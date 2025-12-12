import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Heart, Star, Sparkles, Cross } from 'lucide-react';

interface PhotoFrameProps {
  imageUrl?: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  glow?: boolean;
}

// Frases bíblicas curtas para as polaroids
const biblicalPhrases = [
  'Deus é amor',
  'Jesus te ama',
  'Alegrai-vos',
  'Fé e amor',
  'Paz de Cristo',
  'Bendito seja',
  'Deus cuida',
  'Sempre juntos',
  'Com amor',
  'Abençoados',
  'Em Cristo',
  'Luz divina',
  'Graça e paz',
  'Santo amor',
  'Fé sempre',
  'Amém!',
  'Cristo vive',
  'Louvor',
  'Gratidão',
  'Esperança',
  'Fé viva',
  'Amor eterno',
  'Paz e bem',
  'Aleluia!',
  'Santo Santo',
  'Glória a Deus',
  'Hosana',
  'Maranata',
  'Shalom',
  'Ágape',
  'Unidos em fé',
  'Jesus salva',
  'Deus provê',
  'Seja luz',
  'Fé, esperança',
  'Amor maior',
  'Cristo Rey',
  'Deus conosco',
  'Benção divina',
  'Vida eterna',
  'Santificado',
  'Bem-aventurado',
  'Filho de Deus',
  'Cordeiro santo',
  'Rei dos reis',
  'Alfa e Ômega',
  'Eu sou',
  'Emanuel',
  'Messias',
  'Salvador',
  'Redentor',
  'Senhor',
  'Caminho verdade',
  'Pão da vida',
  'Luz do mundo',
  'Bom pastor',
  'Ressurreição',
  'Vida abundante',
  'Rocha eterna',
  'Fortaleza',
  'Refúgio',
  'Torre forte',
  'Escudo',
  'Libertador',
  'Misericordioso',
  'Fiel',
  'Justo',
  'Santo dos santos',
  'Glorioso',
  'Majestoso',
  'Onipotente',
  'Onisciente',
  'Onipresente',
  'Eterno Pai',
  'Espírito Santo',
  'Parácleto',
  'Consolador',
  'Santificador',
  'Guia divino',
  'Força celeste',
  'Graça infinita',
  'Perdão total',
  'Amor ágape',
  'Comunhão santa',
  'Corpo de Cristo',
  'Família de Deus',
  'Filhos da luz',
  'Herdeiros',
  'Sacerdócio real',
  'Nação santa',
  'Povo escolhido',
  'Sal da terra',
  'Luz das nações'
];

// Ícones cristãos
const icons = [
  { component: Heart, label: '❤️' },
  { component: Star, label: '⭐' },
  { component: Sparkles, label: '✨' },
  { component: Cross, label: '✝️' }
];

export function PhotoFrame({ 
  imageUrl, 
  alt = 'Foto', 
  size = 'medium',
  glow = true 
}: PhotoFrameProps) {
  // Seleciona frase e ícone baseado em hash aleatório do tamanho/posição
  const randomIndex = Math.floor(Math.random() * biblicalPhrases.length);
  const phrase = biblicalPhrases[randomIndex];
  const iconData = icons[randomIndex % icons.length];
  const IconComponent = iconData.component;
  
  const sizeConfig = {
    small: {
      container: 'w-36',
      image: 'h-36',
      text: 'text-xs',
      padding: 'p-2',
      bottom: 'pb-10',
      icon: 12
    },
    medium: {
      container: 'w-52',
      image: 'h-52',
      text: 'text-sm',
      padding: 'p-3',
      bottom: 'pb-12',
      icon: 16
    },
    large: {
      container: 'w-72',
      image: 'h-72',
      text: 'text-base',
      padding: 'p-4',
      bottom: 'pb-16',
      icon: 20
    }
  };

  const config = sizeConfig[size];

  return (
    <motion.div
      className={`
        ${config.container}
        bg-[#fff9e6] 
        ${config.padding}
        ${config.bottom}
        rounded-lg
        ${glow ? 'shadow-[0_0_20px_rgba(255,249,230,0.4)]' : 'shadow-[0_8px_16px_rgba(0,0,0,0.3)]'}
        relative
      `}
      style={{
        boxShadow: glow 
          ? '0 0 20px rgba(255, 249, 230, 0.4), 0 10px 30px rgba(0, 0, 0, 0.3)'
          : '0 10px 30px rgba(0, 0, 0, 0.3)'
      }}
      whileHover={{ 
        scale: 1.05,
        rotate: Math.random() > 0.5 ? 2 : -2,
        transition: { duration: 0.3 }
      }}
    >
      {/* Área da foto */}
      <div className={`${config.image} w-full rounded-sm overflow-hidden bg-gradient-to-br from-[#2a2a35] to-[#1a1a24] flex items-center justify-center`}>
        {imageUrl ? (
          <ImageWithFallback 
            src={imageUrl} 
            alt={alt}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2a2a35] to-[#1a1a24]">
            <span className="text-[#fff9e6]/30 text-sm">📷</span>
          </div>
        )}
      </div>

      {/* Área de texto no estilo Polaroid (parte de baixo) */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center"
           style={{ 
             height: size === 'small' ? '36px' : size === 'medium' ? '44px' : '60px',
             paddingBottom: size === 'small' ? '4px' : size === 'medium' ? '6px' : '8px'
           }}>
        
        {/* Frase bíblica ou ícone (alternado) */}
        {randomIndex % 2 === 0 ? (
          // Texto
          <motion.p 
            className={`${config.text} text-[#2a2a35] font-handwriting italic`}
            style={{ 
              fontFamily: 'cursive',
              letterSpacing: '0.3px'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.3 }}
          >
            {phrase}
          </motion.p>
        ) : (
          // Ícone
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
          >
            <IconComponent 
              size={config.icon} 
              className="text-[#2a2a35]/70"
            />
          </motion.div>
        )}
      </div>

      {/* Fita adesiva no topo (efeito realista) */}
      <div 
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-[#fff9e6]/40 opacity-50 rounded-sm"
        style={{
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)',
          transform: 'translateX(-50%) rotate(-2deg)'
        }}
      />
    </motion.div>
  );
}
