import React, { useState, useEffect } from "react";

export default function Home() {
const lblHome = "MEGADENT";
//Src images
const srcTooth3d = '../../../../images/tooth3d.png';
const srcToothBrush = '../../../../images/toothbrush.png';
const srcToothBrushes = '../../../../images/toothbrushes.png';
const srcToothpaste = '../../../../images/toothpaste.png';

//Animaciones segùn el scroll en las imagenes del home
const handleScroll = () => {
    //scroll
    const scroll = window.scrollY/5;

    if(scroll <= 148){
        //images
        const toothTopLeft = document.getElementById("toothTopLeft"); // -50px, -200px initial
        toothTopLeft.style.transform = `translate(-50px, calc(-200px - ${scroll}px))`;

        const toothTopBottom = document.getElementById("toothTopBottom"); // 100px, -50px initial
        toothTopBottom.style.transform = `translate(calc(100px + ${scroll/2}px), calc(-50px - ${scroll * 2}px))`;

        const toothTopRight = document.getElementById("toothTopRight"); // 250px, -150px initial
        toothTopRight.style.transform = `translate(calc(250px + ${scroll}px), calc(-150px - ${scroll/10}px))`;

        const toothBottomRight = document.getElementById("toothBottomRight"); // 100px, 150px initial
        toothBottomRight.style.transform = `translate(calc(100px + ${scroll}px), calc(150px + ${scroll}px))`;

        const toothBottomLeft = document.getElementById("toothBottomLeft"); // -120px, 150px initial
        toothBottomLeft.style.transform = `translate(calc(-120px - ${scroll}px), calc(150px + ${scroll}px))`;

        const toothBrush = document.getElementById("toothBrush"); // -340px, -100px initial
        toothBrush.style.transform = `translate(calc(-340px - ${scroll}px), calc(-100px - ${scroll / 10}px))`;

        const toothBrushes = document.getElementById("toothBrushes"); // -200px, -270px initial
        toothBrushes.style.transform = `translate(calc(-200px - ${scroll}px), calc(-270px - ${scroll}px))`;

        const toothPaste = document.getElementById("toothPaste"); // 350px, 120px initial
        toothPaste.style.transform = `translate(calc(350px + ${scroll}px), calc(120px + ${scroll / 10}px))`;
    }
}

useEffect(() => {
    //Listener de scroll
    window.addEventListener("scroll", handleScroll);

    // Se remueve el listener cuando se desmonta el componente
    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);

  return (
    <>
      <section className="motion-reduce:min-h-0 sm:min-h-[calc(100vh+1000px)]" >
        <div className="sticky top-0">
          <div
            className="relative h-screen overflow-hidden"
            style={{ background: "#3d5bc7" }}
          >
            {/* Dentist text */}
            <div className="absolute inset-0 z-10 flex overflow-hidden">
              <div className="relative m-auto">
                <div className="relative flex items-center">
                 {/* Contenedores de texto */}
                    <h1 className="relative text-center">
                        <span>
                        {Array.from(lblHome).map((letter, index) => (
                            <span key={index} className="relative inline-flex transition delay-[var(--delay)] duration-300 font-semibold text-9xl" style={{ fontFamily: 'Inter, sans-serif', zIndex: letter === "E" ? 50 : 0  }}>
                                {letter}
                            </span>
                            ))}
                        </span>
                    </h1>

                  {/* Contenedores de imagenes */}
                  {/* Diente (top-left)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="toothTopLeft" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-50px, -200px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-180" style={{width: "102px", height: "122px"}}/>
                    </div>
                  </div>

                  {/* Diente (top-bottom)*/}
                  <div className="absolute flex w-full justify-center transition-all z-10">
                    <div id="toothTopBottom" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(100px, -50px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[220deg]" style={{width: "102px", height: "122px"}}/>
                    </div>
                  </div>

                  {/* Diente (top-right)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="toothTopRight" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(250px, -150px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[320deg]" style={{width: "102px", height: "122px"}}/>
                    </div>
                  </div>

                  {/* Diente */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="toothBottomRight" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(100px, 150px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[340deg] " style={{width: "102px", height: "122px"}}/>
                    </div>
                  </div>

                  {/* Diente */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="toothBottomLeft" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-120px, 150px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[35deg]" style={{width: "102px", height: "122px"}}/>
                    </div>
                  </div>

                  {/* Cepillo dental */}
                  <div className="absolute flex w-full justify-center transition-all z-10">
                    <div id="toothBrush" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-340px, -100px)"}}>
                        <img src={srcToothBrush} alt="tooth" className="rotate-[360deg]" style={{width: "207px", height: "350px"}}/>
                    </div>
                  </div>

                  {/* Cepillos dentales */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="toothBrushes" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-200px, -270px)"}}>
                        <img src={srcToothBrushes} alt="tooth" className="rotate-[10deg]" style={{width: "268px", height: "400px"}}/>
                    </div>
                  </div>

                  {/* Pasta dental */}
                  <div className="absolute flex w-full justify-center transition-all z-10">
                    <div id="toothPaste" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(350px, 120px)"}}>
                        <img src={srcToothpaste} alt="tooth" className="rotate-[10deg]"/>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
