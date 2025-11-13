import { motion } from 'framer-motion';
import ServiceCard from './components/Card';

export default function Services() {
  // Src images
  const whiteHeartSrc = '/images/services/white-heart.png';
  const crown3dSrc = '/images/services/crown3d.png';
  const diamond3dSrc = '/images/services/diamond3d.png';
  const syringe3dSrc = '/images/services/syringe3d.png';
  // SRC video
  const dentalVideoSrc = '/images/services/dentist_video.mp4';
  return (
    <section id="servicios">
      <div className="mt-[100px] mb-[100px] pt-[100px] pb-[100px] bg-[#EFF0F1] rounded-3xl">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-5 p-5 justify-items-center md:grid-cols-3">
            {/* Long card */}
            <div className="row-span-2">
              <div className="relative w-[344px] h-full">
                <motion.video
                  variants={{
                    hidden: {
                      opacity: 0,
                      scale: 1.2,
                    },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      transition: {
                        duration: 1,
                        delay: 0.2,
                        ease: 'easeOut',
                      },
                    },
                  }}
                  src={dentalVideoSrc}
                  aria-label="dental-video"
                  playsInline
                  autoPlay
                  loop
                  muted
                  className="absolute top-0 left-0 w-full h-full object-cover rounded-3xl"
                >
                  Your browser does not support the video tag.
                </motion.video>
                <div className="relative z-10 p-5">
                  <h1 className="text-3xl font-bold text-white">Ortodoncia</h1>
                  <p className="text-justify text-white text-xl mt-3">
                    La ortodoncia es una especialidad dental que corrige dientes y mandíbulas desalineados para mejorar la salud y estética bucal.
                  </p>
                </div>
              </div>
            </div>

            {/* Service card */}
            <ServiceCard tipo="Preventivo" srcIcon={whiteHeartSrc} bgIcon="#CE9091"></ServiceCard>
            <ServiceCard tipo="Preventivo" srcIcon={crown3dSrc} bgIcon="#DFBC7F"></ServiceCard>
            <ServiceCard tipo="Preventivo" srcIcon={diamond3dSrc} bgIcon="#ADA8D1"></ServiceCard>
            <ServiceCard tipo="Preventivo" srcIcon={syringe3dSrc} bgIcon="#66BBF1"></ServiceCard>
          </div>
        </div>
      </div>
    </section>
  );
}
