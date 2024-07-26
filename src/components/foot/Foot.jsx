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
                    <div className="flex flex-row items-center justify-center">
                        <div className="text-white text-[18px] font-black mb-[20px]">
                            <h1 className="text-8xl">MEGA</h1>
                        </div>
                        <img src={srcTooth3d} alt="Tooth3d" width={85.76}/>
                        <div className="text-white text-[18px] font-black mb-[20px]">
                            <h1 className="text-8xl">DENT</h1>
                        </div>
                    </div>
                </div>

                {/* Texto de descripcion quienes somos y redes sociales */}
                <div className="container mx-auto">
                    <div className="flex p-5">
                        <div className="flex-1 w-full p-5">
                            <div className="text-white font-normal mb-[20px]">
                                <p className="text-md ">“Somos una clínica dental preparada para ofrecerte una amplia gama de servicios odontológicos de alta calidad, desde limpiezas rutinarias y empastes hasta ortodoncia avanzada y cirugía dental. Contamos con un equipo de profesionales altamente capacitados y tecnología de vanguardia para garantizar tu salud bucal y una experiencia cómoda y segura.”</p>
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col items-end pe-[50px] w-32">
                            <div className="text-white font-bold mb-[20px] text-end">
                                <p className="text-xl">Síguenos en</p>
                            </div>

                            <div className="text-white font-bold flex flex-col items-center space-y-2 pe-[30px]">
                                <FaInstagram className="text-5xl"/>
                                <FaFacebookSquare className="text-5xl"/>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <hr class="my-12 h-0.5 border-t-0 bg-neutral-100 bg-white" />

                {/* footer text */}
                <div className="container mx-auto">
                    <div className="flex w-full justify-between">
                        {/* Megadent */}
                        <div className="w-1/3 flex justify-center">
                            <div className="text-white text-[18px] font-semibold mb-[20px] text-center">
                                <h1 className="text-2xl">© MEGADENT</h1>
                            </div>
                        </div>

                        {/* Vertical divider */}
                        <div className="flex justify-center">
                            <div className="inline-block h-[50px] min-h-[1em] w-0.5 self-stretch bg-white"></div>
                        </div>

                        {/* TKSOHLT */}
                        <div className="w-1/3 flex justify-center">
                            <div className="text-white text-[18px] font-semibold mb-[20px] text-center">
                                <h1 className="text-2xl">TKSOHLT</h1>
                            </div>
                        </div>

                        {/* Vertical divider */}
                        <div className="flex justify-center">
                            <div className="inline-block h-[50px] min-h-[1em] w-0.5 self-stretch bg-white"></div>
                        </div>

                        {/* megadent@gmail.com */}
                        <div className="w-1/3 flex justify-center">
                            <div className="text-white text-[18px] font-semibold mb-[20px] text-center">
                                <h1 className="text-2xl">megadent@gmail.com</h1>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}
