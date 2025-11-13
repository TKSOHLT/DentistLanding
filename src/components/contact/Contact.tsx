import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FaRegPaperPlane } from 'react-icons/fa';
import DateTimePicker from './components/DateTimePicker.js';

export default function Contact() {
  const [value, setValue] = useState('10:00');

  const onChange = (timeValue) => {
    setValue(timeValue);
  };

  return (
    <section id="contacto">
      <div className="mt-[100px] pb-[100px] relative">
        <div className="container mx-auto">
          <div className="flex justify-center mb-10">
            <h1 className="text-5xl font-bold text-center">Agenda tu cita</h1>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 p-5">
            {/* Formulario de contacto */}
            <div className="grid grid-cols-2 gap-10">
              {/* Nombre */}
              <div className="col-span-2">
                <input
                  className="w-full h-[50px] p-4 border border-[0.1px] border-[#2C2C2C] rounded-full"
                  type="text"
                  placeholder="Nombre completo"
                />
              </div>
              {/* Motivo de la visita */}
              <div className="col-span-2">
                <input
                  className="w-full h-[50px] p-4 border border-[0.1px] border-[#2C2C2C] rounded-full"
                  type="text"
                  placeholder="Motivo de la visita"
                />
              </div>
              {/* Fecha y hora */}
              <div className="col-span-2">
                <DateTimePicker></DateTimePicker>
              </div>
              {/* Enviar */}
              <div className="col-span-1">
                <button className="flex items-center justify-center w-full h-[50px] rounded-full text-white font-light text-xl py-2 px-4 border border-[#2C2C2C] bg-[#2C2C2C] hover:bg-white hover:text-black focus:outline-none focus:shadow-outline">
                  <span className="mr-2">Enviar</span>
                  <FaRegPaperPlane className="text-2xl" />
                </button>
              </div>
              {/* Whatsapp */}
              <div className="col-span-1">
                <a href="https://wa.me/+5511999999999" target="_blank" rel="noopener noreferrer">
                  <button className="flex items-center justify-center w-full h-[50px] rounded-full text-white font-light text-xl bg-green-500 py-2 px-4 border border-[#2C2C2C] hover:bg-green-700 focus:outline-none focus:shadow-outline">
                    <span className="mr-2">Whatsapp</span>
                    <FaWhatsapp className="text-2xl" />
                  </button>
                </a>
              </div>
            </div>

            {/* Mapa */}
            <div className="flex items-center justify-center bg-gray-200 rounded-3xl p-4 h-[25em]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d508.2265623173341!2d-97.38389752765859!3d18.448200280453595!3m2!1i1024!2i768!4f13.1!2m1!1sRestaurantes!5e0!3m2!1ses!2smx!4v1763060728314!5m2!1ses!2smx"
                className='rounded-3xl w-full h-full'
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
