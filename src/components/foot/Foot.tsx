import React, { useState } from "react";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";

export default function Foot() {
  const srcTooth3d = "../../../../images/home/tooth3d.png";

  return (
    <>
      <div className="mt-[100px] relative bg-[#2c2c2c]">
        {/* MEGA[TOOTH]DENT */}
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="text-white font-black">
              <h1 className="text-5xl md:text-8xl">MEGA</h1>
            </div>
            <img
              src={srcTooth3d}
              alt="Tooth3d"
              className="w-[60px] md:w-[85.76px]"
            />
            <div className="text-white font-black">
              <h1 className="text-5xl md:text-8xl">DENT</h1>
            </div>
          </div>
        </div>

        {/* Descripción y redes */}
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row p-5 space-y-8 md:space-y-0 md:space-x-8">
            <div className="flex-1">
              <p className="text-white text-sm md:text-md font-normal">
                “Somos una clínica dental preparada para ofrecerte una amplia
                gama de servicios odontológicos de alta calidad, desde limpiezas
                rutinarias y empastes hasta ortodoncia avanzada y cirugía
                dental. Contamos con un equipo de profesionales altamente
                capacitados y tecnología de vanguardia para garantizar tu salud
                bucal y una experiencia cómoda y segura.”
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end md:pe-[50px] space-y-4">
              <p className="text-white font-bold text-lg md:text-xl text-center md:text-end">
                Síguenos en
              </p>
              <div className="flex space-x-4 text-white">
                <FaInstagram className="text-4xl md:text-5xl" />
                <FaFacebookSquare className="text-4xl md:text-5xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-12 h-0.5 border-t-0 bg-white" />

        {/* Footer text */}
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-10">
            {/* MEGADENT */}
            <div className="text-white text-center text-lg font-semibold">
              <h1 className="text-xl">© MEGADENT</h1>
            </div>

            {/* Divider */}
            <div className="h-0.5 md:h-[50px] w-[50px] md:w-0.5 bg-white"></div>

            {/* TKSOHLT */}
            <div className="text-white text-center text-lg font-semibold">
              <h1 className="text-xl">TKSOHLT</h1>
            </div>

            {/* Divider */}
            <div className="h-0.5 md:h-[50px] w-[50px] md:w-0.5 bg-white"></div>

            {/* Email */}
            <div className="text-white text-center text-lg font-semibold">
              <h1 className="text-xl break-all">megadent@gmail.com</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
