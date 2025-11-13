import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";

interface CardProps {
  srcIcon?: string;
  bgIcon?: string;
  tipo?: string;
  title?: string;
  description?: string;
  delay?: number;
}

export default function ServiceCard({ 
  srcIcon = '', 
  bgIcon = '#FFE5E5', 
  tipo = 'Popular',
  title = 'Resinas',
  description = 'Las resinas dentales son materiales compuestos usados para reparar y restaurar dientes dañados o cariados, ofreciendo una solución estética y duradera.',
  delay = 0
}: CardProps) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  // Variantes para la card completa
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.9,
      rotateX: -15
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        duration: 0.6,
        delay: delay,
        ease: [0.34, 1.56, 0.64, 1]
      }
    }
  };

  // Estados para manejar hover manualmente
  const [isHovered, setIsHovered] = React.useState(false);

  // Variantes para el icono
  const iconVariants = {
    hidden: { 
      scale: 0, 
      rotate: -180,
      opacity: 0
    },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        delay: delay + 0.2,
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    },
    hover: {
      scale: 1.2,
      rotate: [0, -10, 10, 0],
      transition: {
        duration: 0.5
      }
    }
  };

  // Variantes para el badge de tipo
  const badgeVariants = {
    hidden: { 
      scale: 0,
      x: 20,
      opacity: 0
    },
    visible: {
      scale: 1,
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        delay: delay + 0.3,
        type: "spring",
        stiffness: 150
      }
    },
    hover: {
      scale: 1.1,
      backgroundColor: "#4CA7EB",
      color: "#FFFFFF",
      transition: {
        duration: 0.2
      }
    }
  };

  // Variantes para el título
  const titleVariants = {
    hidden: { 
      opacity: 0,
      x: -20
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        delay: delay + 0.4
      }
    },
    hover: {
      x: 5,
      color: "#4CA7EB",
      transition: {
        duration: 0.2
      }
    }
  };

  // Variantes para la descripción
  const descriptionVariants = {
    hidden: { 
      opacity: 0,
      y: 10
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: delay + 0.5
      }
    }
  };


  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{
        y: -10,
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(76, 167, 235, 0.25)",
        borderColor: "#4CA7EB",
        transition: {
          duration: 0.3,
          ease: "easeOut"
        }
      }}
      whileTap={{
        scale: 0.98,
        y: -5
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-white rounded-3xl w-[344px] cursor-pointer border-2 border-white overflow-hidden"
      style={{ 
        transformStyle: "preserve-3d",
        perspective: "1000px"
      }}
    >
      {/* Efecto de brillo al hover */}
      <motion.div
        animate={isHovered ? {
          x: "200%",
          opacity: [0, 1, 0],
        } : {
          x: "-100%",
          opacity: 0
        }}
        transition={{
          duration: 1,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none z-10"
        style={{
          transform: "skewX(-20deg)"
        }}
      />

      {/* Top */}
      <div className="flex justify-between p-5 relative z-20">
        <motion.div
          variants={iconVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          whileHover={{
            scale: 1.2,
            rotate: [0, -10, 10, 0],
            transition: {
              duration: 0.5
            }
          }}
          className="w-[63px] h-[63px] flex items-center justify-center rounded-lg"
          style={{ backgroundColor: bgIcon }}
        >
          {srcIcon ? (
            <img
              className="mx-auto"
              src={srcIcon}
              alt="service icon"
              width="33px"
              height="31px"
            />
          ) : (
            <Heart className="text-white" size={28} />
          )}
        </motion.div>

        <motion.div
          variants={badgeVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          whileHover={{
            scale: 1.1,
            backgroundColor: "#4CA7EB",
            color: "#FFFFFF",
            transition: {
              duration: 0.2
            }
          }}
          className="bg-[#EFF0F1] rounded-lg text-center content-center px-4 py-2 font-medium text-sm"
        >
          {tipo}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5 pt-1 relative z-20">
        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-2xl font-bold text-start"
          style={{
            color: isHovered ? "#4CA7EB" : "#000000"
          }}
        >
          {title}
        </motion.h1>
        
        <motion.p
          variants={descriptionVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-justify text-[#6B6B6B] text-sm mt-3 leading-relaxed"
        >
          {description}
        </motion.p>

        {/* Indicador de "Ver más" que aparece en hover */}
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 10
          }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2 mt-4 text-[#4CA7EB] font-semibold text-sm"
        >
          <span>Ver más detalles</span>
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ 
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            →
          </motion.span>
        </motion.div>
      </div>

      {/* Decoración de esquina */}
      <motion.div
        className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-[#4CA7EB]/10 to-transparent rounded-tl-full"
        animate={{
          scale: isHovered ? 1 : 0,
          opacity: isHovered ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}
