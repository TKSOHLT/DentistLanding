import React, { useState, useEffect } from "react";


export default function BannerText() {
    const toothBrackets = '../../../public/images/promotions/toothbrackets.png';
    const toothsBrackets = '../../../public/images/promotions/toothsbrackets.png';

return (
    <>
<div className="grid grid-cols-12 gap-y-8 items-center md:grid-cols-12 overflow-x-hidden">
    {/* Ten la */}
    <div className="col-start-3 col-span-1">
        {/* Shadow Ten */}
        <span
            className="absolute text-3xl md:text-6xl lg:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-139px,0px)" }}
        >
            TEN
        </span>
        <span className="relative text-3xl md:text-6xl lg:text-8xl font-semibold z-1">TEN</span>
    </div>
    <div className="col-span-4 text-center pl-[100px]">
        {/* Shadow LA */}
        <span
            className="absolute text-3xl md:text-6xl lg:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-50px,0px)" }}
        >
            LA
        </span>
        <span className="relative text-3xl md:text-6xl lg:text-8xl font-semibold z-1">LA</span>
    </div>
    <div className="col-span-4">
        <img
            src={toothBrackets}
            alt="Dientes con brackets"
            width={"251px"}
            height={"167px"}
        />
    </div>

    {/* Sonrisa */}
    <div
        className="col-start-3 col-span-3 content-center"
        style={{ height: "167px" }}
    >
        <img
            src={toothsBrackets}
            alt="Dientes con brackets"
            width={"251px"}
            className="align-bottom"
        />
    </div>
    <div className="col-span-1 text-start">
        {/* Shadow SONRISA */}
        <span
            className="absolute text-3xl md:text-6xl lg:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(130px,0px)" }}
        >
            SONRISA
        </span>
        <span className="relative col-start-1 text-3xl md:text-6xl lg:text-8xl font-semibold z-1">SONRISA</span>
    </div>

    {/* Perfecta y button */}
    <div
        className="col-start-3 col-span-4 content-center text-center"
        style={{ height: "167px" }}
    >
        {/* Shadow PERFECTA */}
        <span
            className="absolute text-3xl md:text-6xl lg:text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-200px,0px)" }}
        >
            PERFECTA
        </span>
        <span className="relative text-3xl md:text-6xl lg:text-8xl font-semibold z-1">PERFECTA</span>
    </div>

    <div className="col-end-12 col-span-4">
        <button className="bg-gray-800 text-white font-bold py-2 px-4 rounded-full text-sm md:text-3xl lg:text-5xl border-2 border-slate-300 hover:border-[#243c5a]">
            Agendar cita
        </button>
    </div>
</div>
    </>
    );
}
