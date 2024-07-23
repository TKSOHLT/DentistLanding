import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FaRegPaperPlane } from "react-icons/fa";
import DateTimePicker from './components/DateTimePicker.jsx';

export default function Contact() {
    // src images
    const doctorOneSrc = "../../../public/images/team/doctor1.png";
    const doctorTwoSrc = "../../../public/images/team/doctor2.png";
    const doctorThreeSrc = "../../../public/images/team/doctor3.png";

    const [value, setValue] = useState('10:00');

    const onChange = (timeValue) => {
        setValue(timeValue);
    }

    return (
        <>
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
                                <button className="flex items-center justify-center w-full h-[50px] rounded-full text-white font-light text-xl bg-green-500 py-2 px-4 border border-[#2C2C2C] bg-[#2C2C2C] hover:bg-white hover:text-black focus:outline-none focus:shadow-outline">
                                    <span className="mr-2">Enviar</span>
                                    <FaRegPaperPlane className="text-2xl" />
                                </button>
                            </div>
                            {/* Whatsapp */}
                            <div className="col-span-1">
                                <a
                                    href="https://wa.me/+5511999999999"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <button className="flex items-center justify-center w-full h-[50px] rounded-full text-white font-light text-xl bg-green-500 py-2 px-4 border border-[#2C2C2C] hover:bg-green-700 focus:outline-none focus:shadow-outline">
                                        <span className="mr-2">Whatsapp</span>
                                        <FaWhatsapp className="text-2xl" />
                                    </button>
                                </a>
                            </div>
                        </div>

                        {/* Mapa */}
                        <div className="flex items-center justify-center bg-gray-200 rounded-3xl p-4">
                            Mapa
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
