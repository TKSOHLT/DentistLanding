import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";

export default function Card({ srcDoc = "" }) {
    return (
        <>
            {/* Cards */}
            <div className="container bg-[#EFF0F1] p-5 rounded-3xl max-h-[360px] overflow-hidden transition-all duration-500 min-h-[400px] hover:max-h-[1000px]">
                {/* Top card */}
                <div className="w-full">
                    <img src={srcDoc} alt="" height="600px" width="100%" className="filter grayscale duration-500 hover:filter-none"/>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center items-center mt-5">
                    <h1 className="text-3xl font-bold">Dr. Carlos</h1>
                    <div className="flex justify-between w-1/2 mt-3">
                        <FaInstagram className="text-3xl cursor-pointer" />
                        <FaFacebook className="text-3xl cursor-pointer" />
                        <FiTwitter className="text-3xl cursor-pointer" />
                    </div>
                </div>
            </div>
        </>
    );
}
