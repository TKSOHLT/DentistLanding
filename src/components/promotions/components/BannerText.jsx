import React, { useState, useEffect } from "react";
import anime from "animejs";

export default function BannerText() {
  const toothBrackets = "../../../public/images/promotions/toothbrackets.png";
  const toothsBrackets = "../../../public/images/promotions/toothsbrackets.png";

  useEffect(() => {
    console.log(window.innerWidth);
    const width = window.innerWidth;

    // anime({
    //     targets: '.text-shadow-ten',
    //     translateX: width,
    //     loop: true,
    //     easing: 'easeInOutSine',
    //     duration: 5000,
    //     delay: anime.stagger(1000)
    // });

    // anime({
    //     targets: '.text-shadow-la',
    //     translateX: width,
    //     loop: true,
    //     easing: 'easeInOutSine',
    //     duration: 5000,
    //     delay: anime.stagger(1000)
    // });

    // anime({
    //     targets: '.text-shadow-ten',
    //     translateX: 250,
    //     rotate: '1turn',
    //     backgroundColor: '#FFF',
    //     delay: anime.stagger(1000)
    // });
  }, []);
  return (
    <>
      <div className="grid grid-cols-12 gap-y-8 items-center overflow-x-hidden px-4 sm:px-6 lg:px-8">
        {/* TEN */}
        <div className="col-span-6 sm:col-span-4 md:col-start-3 md:col-span-1 relative">
          <span
            className="absolute text-5xl sm:text-6xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-50px, 0px)" }}
          >
            TEN
          </span>
          <span className="relative text-5xl sm:text-6xl md:text-8xl font-semibold z-1">
            TEN
          </span>
        </div>

        {/* LA */}
        <div className="col-span-6 sm:col-span-8 md:col-end-8 md:col-span-4 text-center relative">
          <span
            className="absolute text-5xl sm:text-6xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-20px, 0px)" }}
          >
            LA
          </span>
          <span className="relative text-5xl sm:text-6xl md:text-8xl font-semibold z-1">
            LA
          </span>
        </div>

        {/* Imagen brackets */}
        <div className="col-span-12 md:col-span-4 flex justify-center">
          <img
            src={toothBrackets}
            alt="Dientes con brackets"
            className="w-[180px] sm:w-[200px] md:w-[251px] h-auto"
          />
        </div>

        {/* Imagen Sonrisa */}
        <div
          className="col-span-12 sm:col-span-6 md:col-start-3 md:col-span-3 flex justify-center"
          style={{ height: "167px" }}
        >
          <img
            src={toothsBrackets}
            alt="Dientes con brackets"
            className="w-[180px] sm:w-[200px] md:w-[251px] h-auto align-bottom"
          />
        </div>

        {/* SONRISA */}
        <div className="col-span-12 sm:col-span-6 flex justify-center sm:justify-start relative">
          <span
            className="absolute text-4xl sm:text-5xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(90px, 0px)" }}
          >
            SONRISA
          </span>
          <span className="relative text-4xl sm:text-5xl md:text-8xl font-semibold z-1">
            SONRISA
          </span>
        </div>

        {/* PERFECTA */}
        <div
          className="col-span-12 md:col-start-3 md:col-span-4 text-center relative"
          style={{ height: "167px" }}
        >
          <span
            className="absolute text-4xl sm:text-6xl md:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-80px, 0px)" }}
          >
            PERFECTA
          </span>
          <span className="relative text-4xl sm:text-6xl md:text-8xl font-semibold z-1">
            PERFECTA
          </span>
        </div>

        {/* Botón */}
        <div className="col-span-12 text-center md:col-end-12 md:col-span-4 md:text-start">
          <button className="bg-gray-800 text-white font-bold py-2 px-4 rounded-full text-3xl sm:text-4xl md:text-3xl lg:text-5xl border-2 border-slate-300 hover:border-[#243c5a]">
            Agendar cita
          </button>
        </div>
      </div>
    </>
  );
}
