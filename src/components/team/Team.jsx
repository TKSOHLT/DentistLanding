import React, { useState } from "react";
import Card from "./components/Card.jsx"

export default function Team() {
    // src images
    const doctorOneSrc = "../../../public/images/team/doctor1.png";
    const doctorTwoSrc = "../../../public/images/team/doctor2.png";
    const doctorThreeSrc = "../../../public/images/team/doctor3.png";

    return (
    <>
        <div className="mt-[100px] pb-[100px]">
            <div className="relative container mx-auto">
                <div className="flex justify-center mb-10">
                    <h1 className="text-5xl font-bold text-center">Conoce a nuestro equipo</h1>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {/* Cards */}
                    <Card srcDoc={ doctorThreeSrc }></Card>
                    <Card srcDoc={ doctorThreeSrc }></Card>
                    <Card srcDoc={ doctorThreeSrc }></Card>
                </div>
            </div>
        </div>
    </>
    );
}
