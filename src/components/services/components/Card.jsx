import React from "react";

export default function Card({srcIcon = '', bgIcon = '', tipo = ''}){

    return(
        // Service card
        <div className="container bg-white rounded-3xl w-[344px] cursor-pointer border border-white hover:border-[#4CA7EB]">
        {/* top */}
        <div className="flex justify-between p-5">
            <div className="w-[63px] h-[39px] content-center rounded-lg pl-5 pr-5" style={{ backgroundColor: bgIcon }}>
                <img
                    className="mx-auto"
                    src={srcIcon}
                    alt="white-heart"
                    width="33px"
                    height="31px"
                />
            </div>

            <div className="bg-[#EFF0F1] rounded-lg text-center content-center p-2">
                {tipo}
            </div>
        </div>

        {/* Content */}
        <div className="p-5 pt-1">
            <h1 className="text-2xl font-bold">Resinas</h1>
            <p className="text-justify text-[#6B6B6B] text-sm mt-3">
                Las resinas dentales son materiales compuestos usados para
                reparar y restaurar dientes dañados o cariados, ofreciendo una
                solución estética y duradera.
            </p>
        </div>
    </div>
    );
}