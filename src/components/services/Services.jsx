import React, { useState } from "react";
import Card from './components/Card.jsx'

export default function Services() {
    // Src images
    const whiteHeartSrc = "../../../public/images/services/white-heart.png";
    const crown3dSrc = "../../../public/images/services/crown3d.png";
    const diamond3dSrc = "../../../public/images/services/diamond3d.png";
    const syringe3dSrc = "../../../public/images/services/syringe3d.png";
    // SRC video
    const dentalVideoSrc =
        "../../../public/images/services/depositphotos_187817590-stock-video-dentist-at-work-in-the.mp4";
    return (
        <>
            <div className="mt-[100px] mb-[100px] pt-[100px] pb-[100px] bg-[#EFF0F1] rounded-3xl">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 gap-5 p-5 justify-items-center md:grid-cols-3">
                        {/* Long card */}
                        <div className="row-span-2">
                            <div className="relative w-[344px] h-full">
                                <video
                                    src={dentalVideoSrc}
                                    alt="dental-video"
                                    playsInline
                                    autoPlay
                                    loop
                                    muted
                                    className="absolute top-0 left-0 w-full h-full object-cover rounded-3xl"
                                    >
                                    Your browser does not support the video tag.
                                </video>
                                <div className="relative z-10 p-5">
                                    <h1 className="text-3xl font-bold text-white">Ortodoncia</h1>
                                    <p className="text-justify text-white text-xl mt-3">
                                        La ortodoncia es una especialidad dental que corrige dientes y mandíbulas desalineados para mejorar la salud y estética bucal.
                                    </p>

                                </div>
                            </div>
                        </div>

                        {/* Service card */}
                        <Card tipo="Preventivo" srcIcon={whiteHeartSrc} bgIcon="#CE9091"></Card>
                        <Card tipo="Preventivo" srcIcon={crown3dSrc} bgIcon="#DFBC7F"></Card>
                        <Card tipo="Preventivo" srcIcon={diamond3dSrc} bgIcon="#ADA8D1"></Card>
                        <Card tipo="Preventivo" srcIcon={syringe3dSrc} bgIcon="#66BBF1"></Card>

                    </div>
                </div>
            </div>
        </>
    );
}
