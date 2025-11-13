import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function PromotionsSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const promotions = [
    { discount: "25%", description: "Descuento", detail: "En tu primera visita" },
    { discount: "15%", description: "Descuento", detail: "En limpieza dental" },
    { discount: "10%", description: "Descuento", detail: "En tratamientos" }
  ];

  // Variantes para el título
  const titleVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Variantes para las flechas de navegación
  const arrowVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (custom: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.3 + custom * 0.1,
        duration: 0.4,
        ease: "backOut"
      }
    }),
    hover: {
      scale: 1.2,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.9
    }
  };

  // Variantes para las cards de promoción
  const cardVariants = {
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
        delay: 0.4 + custom * 0.15,
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1]
      }
    }),
    hover: {
      scale: 1.05,
      borderColor: "#4CA7EB",
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.98
    }
  };

  // Variantes para el contenido de las cards
  const contentVariants = {
    hidden: { opacity: 0 },
    visible: (custom: number) => ({
      opacity: 1,
      transition: {
        delay: 0.6 + custom * 0.15,
        duration: 0.4
      }
    })
  };

  // Variantes para los números de descuento
  const discountVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: (custom: number) => ({
      scale: 1,
      rotate: 0,
      transition: {
        delay: 0.7 + custom * 0.15,
        duration: 0.6,
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    })
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? promotions.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev === promotions.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-white flex items-center justify-center py-12 px-4">
      <div ref={containerRef} className="max-w-7xl w-full">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 mt-[100px]">
          {/* Promociones - Título y controles */}
          <div className="row-span-2 content-center p-10 gap-4">
            <motion.div
              variants={titleVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-4xl mb-5 font-bold"
            >
              Promociones
            </motion.div>
            
            <div className="grid grid-cols-3 gap-8 pe-[5rem]">
              {/* Flecha izquierda */}
              <motion.button
                custom={0}
                variants={arrowVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover="hover"
                whileTap="tap"
                onClick={handlePrevSlide}
                className="col-start-1 p-0 w-10 cursor-pointer"
                aria-label="Anterior promoción"
              >
                <motion.div
                  animate={{
                    x: [-3, 0, -3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-[#E9E9E9] hover:text-[#4CA7EB] transition-colors"
                >
                  <ChevronRight className="size-6 rotate-180" strokeWidth={1.5} />
                </motion.div>
              </motion.button>

              {/* Indicador central */}
              <motion.div
                custom={1}
                variants={arrowVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="col-start-2 flex justify-center items-center"
              >
                <div className="flex gap-2">
                  {promotions.map((_, index) => (
                    <motion.div
                      key={index}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? "w-8 bg-[#1E1E1E]" 
                          : "w-2 bg-[#E9E9E9]"
                      }`}
                      animate={{
                        scale: index === currentSlide ? 1.2 : 1
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Flecha derecha */}
              <motion.button
                custom={2}
                variants={arrowVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover="hover"
                whileTap="tap"
                onClick={handleNextSlide}
                className="col-start-3 p-0 w-10 cursor-pointer"
                aria-label="Siguiente promoción"
              >
                <motion.div
                  animate={{
                    x: [0, 3, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-[#1E1E1E] hover:text-[#4CA7EB] transition-colors"
                >
                  <ChevronRight className="size-6" strokeWidth={1.5} />
                </motion.div>
              </motion.button>
            </div>
          </div>

          {/* Cards promociones */}
          {promotions.map((promo, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover="hover"
              whileTap="tap"
              className="row-span-2 p-1"
            >
              <motion.button 
                className="rounded-[40px] bg-[#F9F9F9] w-full h-[11.75rem] border-2 border-[#F9F9F9] hover:border-[#4CA7EB] transition-all duration-300 relative overflow-hidden"
                whileHover={{
                  boxShadow: "0 10px 30px rgba(76, 167, 235, 0.2)"
                }}
              >
                {/* Efecto de brillo al hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
                  whileHover={{
                    opacity: [0, 0.3, 0],
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    duration: 0.8
                  }}
                />

                <motion.div
                  custom={index}
                  variants={contentVariants}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  className="grid grid-rows-3 gap-2 relative z-10"
                >
                  <motion.span
                    custom={index}
                    variants={discountVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-4xl font-semibold text-[#1E1E1E]"
                  >
                    {promo.discount}
                  </motion.span>
                  
                  <motion.span
                    className="text-2xl font-normal text-[#656464]"
                    whileHover={{ scale: 1.05 }}
                  >
                    {promo.description}
                  </motion.span>
                  
                  <motion.span
                    className="text-xl text-[#1E1E1E]"
                    whileHover={{ scale: 1.05 }}
                  >
                    {promo.detail}
                  </motion.span>
                </motion.div>

                {/* Badge decorativo */}
                <motion.div
                  className="absolute top-3 right-3 bg-[#4CA7EB] text-white text-xs font-bold px-3 py-1 rounded-full opacity-0"
                  whileHover={{
                    opacity: 1,
                    scale: [0, 1.2, 1],
                    rotate: [0, 10, 0]
                  }}
                  transition={{
                    duration: 0.4
                  }}
                >
                  ¡Oferta!
                </motion.div>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}