import React, { useState, useEffect } from "react";
import anime from 'animejs';


export default function BannerText() {
    const toothBrackets = '../../../public/images/promotions/toothbrackets.png';
    const toothsBrackets = '../../../public/images/promotions/toothsbrackets.png';

    useEffect(() => {
        console.log(window.innerWidth)
        const width= window.innerWidth;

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
<div className="grid grid-cols-12 gap-y-8 items-center md:grid-cols-12 overflow-x-hidden">

    {/* Ten la */}
    <div className="col-start-1 col-span-3 md:col-start-3 md:col-span-1">
        {/* Shadow Ten */}
        <span
            className="absolute text-8xl font-semibold text-[#E8E8E8] z-[0] text-shadow-ten"
            style={{ transform: "translate(-139px,0px)" }}
        >
            TEN
        </span>
        <span className="relative text-8xl font-semibold z-1">TEN</span>
    </div>
    <div className="col-span-5 text-center pl-[100px] md:col-end-8 md:col-span-4">
        {/* Shadow LA */}
        <span
            className="absolute text-8xl font-semibold text-[#E8E8E8] z-[0] text-shadow-la"
            style={{ transform: "translate(-50px,0px)" }}
        >
            LA
        </span>
        <span className="relative text-8xl font-semibold z-1">LA</span>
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
        className="col-start-1 col-span-2 content-center md:col-start-3 md:col-span-3"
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
            className="absolute text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(130px,0px)" }}
        >
            SONRISA
        </span>
        <span className="relative col-start-1 text-8xl font-semibold z-1">SONRISA</span>
    </div>

    {/* Perfecta y button */}
    <div
        className="col-start-1 col-span-12 content-center text-center md:col-start-3 md:col-span-4"
        style={{ height: "167px" }}
    >
        {/* Shadow PERFECTA */}
        <span
            className="absolute text-8xl font-semibold text-[#E8E8E8] z-[0]"
            style={{ transform: "translate(-200px,0px)" }}
        >
            PERFECTA
        </span>
        <span className="relative text-8xl font-semibold z-1">PERFECTA</span>
    </div>

    <div className="col-start-1 col-span-12 text-center md:col-end-12 md:col-span-4 md:text-start">
        <button className="bg-gray-800 text-white font-bold py-2 px-4 rounded-full text-5xl md:text-3xl lg:text-5xl border-2 border-slate-300 hover:border-[#243c5a]">
            Agendar cita
        </button>
    </div>
</div>
    </>
    );
}
