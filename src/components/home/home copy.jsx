import React, { useState, useEffect } from "react";

export default function Home() {
const lblHome = "DENTISTA";
//Src images
const srcTooth3d = '../../../../images/tooth3d.png';
const srcToothBrush = '../../../../images/toothbrush.png';
const srcToothBrushes = '../../../../images/toothbrushes.png';
const srcToothpaste = '../../../../images/toothpaste.png';

const handleScroll = () => {
    console.log(window.scrollY)
    const scroll = window.scrollY;

    // if(scroll > )
    const diente = document.getElementById("diente1");
    diente.style.transform = `translate3d(${window.scrollY}px, ${window.scrollY}px, 0px)`;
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
      <setction className="motion-reduce:min-h-0 sm:min-h-[calc(100vh+1000px)]">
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
                    <h1 className="relative z-10 text-center">
                        <span>
                        {Array.from(lblHome).map((letter, index) => (
                            <span key={index} className="inline-flex overflow-hidden pr-[0.05em] font-bold">
                                {letter}
                            </span>
                            ))}
                        </span>
                    </h1>

                  {/* Contenedores de imagenes */}
                  {/* Diente (top-right)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth1" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-50px, -200px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-180 scale-[0.2]"/>
                    </div>
                  </div>

                  {/* Diente (top-bottom)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth2" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(100px, -50px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[220deg] scale-[0.5]"/>
                    </div>
                  </div>

                  {/* Diente (top-left)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth3" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(250px, -150px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[320deg] scale-[0.5]"/>
                    </div>
                  </div>

                  {/* Diente */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth3" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(100px, 150px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[340deg] scale-[0.5]"/>
                    </div>
                  </div>

                  {/* Diente */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth3" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-120px, 150px)"}}>
                        <img src={srcTooth3d} alt="tooth" className="rotate-[35deg] scale-[0.5]"/>
                    </div>
                  </div>

                  {/* Cepillo dental */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth3" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-300px, -100px)"}}>
                        <img src={srcToothBrush} alt="tooth" className="rotate-[360deg] scale-[0.5]"/>
                    </div>
                  </div>

                  {/* Cepillos dentales */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth3" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(-200px, -270px)"}}>
                        <img src={srcToothBrushes} alt="tooth" className="rotate-[10deg] scale-[0.3]"/>
                    </div>
                  </div>

                  {/* Pasta dental */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div id="tooth3" className="image duration-500" style={{translate: "none", rotate: "none", scale: "none", transform: "translate(350px, 120px)"}}>
                        <img src={srcToothpaste} alt="tooth" className="rotate-[10deg] scale-[0.4]"/>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </setction>
    </>
  );
}
