import { FaInstagram, FaFacebook } from 'react-icons/fa';
import { FiTwitter } from 'react-icons/fi';
import { Award, Clock } from 'lucide-react';

export default function Card({ 
  srcDoc = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=600&fit=crop',
  name = 'Dr. Carlos Méndez',
  specialty = 'Dentista',
  experience = '12 años de experiencia',
  certifications = ['UNAM', 'Certificación Nacional'],
  bio = 'Especialista comprometido con la salud integral de sus pacientes, enfocado en medicina preventiva y tratamientos personalizados.',
  social = {
    instagram: '#instagram',
    facebook: '#facebook',
    twitter: '#twitter'
  }
}) {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 max-w-sm">
      {/* Imagen con overlay gradiente */}
      <div className="relative h-[500px] overflow-hidden">
        <img 
          src={srcDoc} 
          alt={name}
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Badge de especialidad */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <p className="text-xs font-semibold text-gray-800">{specialty}</p>
        </div>
      </div>

      {/* Contenido */}
      <div className="p-6">
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{name}</h2>
          <div className="flex items-center justify-center gap-2 text-gray-600 text-sm">
            <Clock size={16} />
            <span>{experience}</span>
          </div>
        </div>

        {/* Certificaciones */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              className="flex items-center gap-1 bg-[#EFF0F1] px-3 py-1 rounded-full"
            >
              <Award size={14} className="text-[#2C2C2C]" />
              <span className="text-xs text-gray-700">{cert}</span>
            </div>
          ))}
        </div>

        {/* Bio - Se expande en hover */}
        <div className="max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-500">
          <p className="text-sm text-gray-600 text-center leading-relaxed mb-4">
            {bio}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 my-4 group-hover:bg-[#2C2C2C] transition-colors duration-500" />

        {/* Redes sociales */}
        <div className="flex justify-center items-center gap-4">
          <a 
            href={social.instagram}
            className="p-2 rounded-full hover:bg-[#2C2C2C] hover:text-white transition-all duration-300 cursor-pointer group/icon"
            aria-label="Instagram"
          >
            <FaInstagram className="text-xl" />
          </a>
          <a 
            href={social.facebook}
            className="p-2 rounded-full hover:bg-[#2C2C2C] hover:text-white transition-all duration-300 cursor-pointer group/icon"
            aria-label="Facebook"
          >
            <FaFacebook className="text-xl" />
          </a>
          <a 
            href={social.twitter}
            className="p-2 rounded-full hover:bg-[#2C2C2C] hover:text-white transition-all duration-300 cursor-pointer group/icon"
            aria-label="Twitter"
          >
            <FiTwitter className="text-xl" />
          </a>
        </div>

        {/* CTA Button - Aparece en hover */}
        <div className="max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500 mt-4">
          <button className="w-full bg-[#2C2C2C] text-white py-3 rounded-full font-semibold hover:bg-black transition-colors duration-300">
            Agendar Cita
          </button>
        </div>
      </div>
    </div>
  );
}
