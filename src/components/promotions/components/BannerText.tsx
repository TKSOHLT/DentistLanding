import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function BannerText() {
  const toothBrackets = "/images/promotions/toothbrackets.png";
  const toothsBrackets = "/images/promotions/toothsbrackets.png";

  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  // Variantes para las palabras
  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: custom * 0.2,
        duration: 0.6,
        ease: [0.43, 0.13, 0.23, 0.96]
      }
    })
  };

  // Variantes para las sombras
  const shadowVariants = {
    hidden: { 
      opacity: 0,
      x: 0,
      y: 0
    },
    visible: (custom: { x: number; y: number; delay: number }) => ({
      opacity: 1,
      x: custom.x,
      y: custom.y,
      transition: {
        delay: custom.delay,
        duration: 0.8,
        ease: "easeOut"
      }
    })
  };

  // Variantes para las imágenes
  const imageVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.5,
      rotate: -10
    },
    visible: (custom: number) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        delay: custom * 0.2,
        duration: 0.7,
        ease: [0.34, 1.56, 0.64, 1]
      }
    })
  };

  // Variantes para el botón
  const buttonVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.8,
      y: 20
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: 1.2,
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        yoyo: Infinity
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen flex items-center justify-center bg-white py-12">
      <div className="grid grid-cols-12 gap-y-8 items-center overflow-x-hidden px-4 sm:px-6 lg:px-8 max-w-7xl w-full">
        {/* TEN */}
        <div className="col-span-6 sm:col-span-4 md:col-start-3 md:col-span-1 relative">
          <motion.span
            custom={{ x: -50, y: 0, delay: 0.1 }}
            variants={shadowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="absolute text-5xl sm:text-6xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
          >
            TEN
          </motion.span>
          <motion.span
            custom={0}
            variants={wordVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative text-5xl sm:text-6xl md:text-8xl font-semibold z-1"
          >
            TEN
          </motion.span>
        </div>

        {/* LA */}
        <div className="col-span-6 sm:col-span-8 md:col-end-8 md:col-span-4 text-center relative">
          <motion.span
            custom={{ x: -20, y: 0, delay: 0.3 }}
            variants={shadowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="absolute text-5xl sm:text-6xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
          >
            LA
          </motion.span>
          <motion.span
            custom={1}
            variants={wordVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative text-5xl sm:text-6xl md:text-8xl font-semibold z-1"
          >
            LA
          </motion.span>
        </div>

        {/* Imagen brackets */}
        <motion.div
          custom={2}
          variants={imageVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="col-span-12 md:col-span-4 flex justify-center"
        >
          <motion.img
            whileHover={{ 
              scale: 1.1,
              rotate: 5,
              transition: { duration: 0.3 }
            }}
            src={toothBrackets}
            alt="Dientes con brackets"
            className="w-[180px] sm:w-[200px] md:w-[251px] h-auto"
          />
        </motion.div>

        {/* Imagen Sonrisa */}
        <motion.div
          custom={3}
          variants={imageVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="col-span-12 sm:col-span-6 md:col-start-3 md:col-span-3 flex justify-center"
          style={{ height: "167px" }}
        >
          <motion.img
            whileHover={{ 
              scale: 1.1,
              rotate: -5,
              transition: { duration: 0.3 }
            }}
            src={toothsBrackets}
            alt="Dientes con brackets"
            className="w-[180px] sm:w-[200px] md:w-[251px] h-auto align-bottom"
          />
        </motion.div>

        {/* SONRISA */}
        <div className="col-span-12 sm:col-span-6 flex justify-center sm:justify-start relative">
          <motion.span
            custom={{ x: 90, y: 0, delay: 0.7 }}
            variants={shadowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="absolute text-4xl sm:text-5xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
          >
            SONRISA
          </motion.span>
          <motion.span
            custom={4}
            variants={wordVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative text-4xl sm:text-5xl md:text-8xl font-semibold z-1"
          >
            SONRISA
          </motion.span>
        </div>

        {/* PERFECTA */}
        <div
          className="col-span-12 md:col-start-3 md:col-span-4 text-center relative"
          style={{ height: "167px" }}
        >
          <motion.span
            custom={{ x: -80, y: 0, delay: 0.9 }}
            variants={shadowVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="absolute text-4xl sm:text-6xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
          >
            PERFECTA
          </motion.span>
          <motion.span
            custom={5}
            variants={wordVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative text-4xl sm:text-6xl md:text-8xl font-semibold z-1"
          >
            PERFECTA
          </motion.span>
        </div>

        {/* Botón */}
        <div className="col-span-12 text-center md:col-end-12 md:col-span-4 md:text-start">
          <motion.button
            variants={buttonVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover="hover"
            whileTap="tap"
            className="bg-gray-800 text-white font-bold py-2 px-4 rounded-full text-3xl sm:text-4xl md:text-3xl lg:text-5xl border-2 border-slate-300 hover:border-[#243c5a] transition-colors duration-300"
          >
            Agendar cita
          </motion.button>
        </div>
      </div>
    </div>
  );
}