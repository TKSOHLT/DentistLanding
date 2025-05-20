import React, { useState, useEffect } from "react";
import BannerText from "./components/BannerText.jsx";
// import ArrowRight from "/icons/arrow-left.jsx";

export default function Us() {
  return (
    <>
      {/*  */}
      <svg viewBox="0 0 1199 41" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_i_210_468)">
          <path
            d="M0 27.125L99.9167 26.66C199.833 26.195 399.667 25.265 599.5 25.73C799.333 26.195 999.167 28.055 1099.08 28.985L1199 29.915V0H1099.08C999.167 0 799.333 0 599.5 0C399.667 0 199.833 0 99.9167 0H0V27.125Z"
            fill="#B3EAFF"
          />
          <g filter="url(#filter1_i_210_468)">
            <path
              d="M0 40.1449L99.9167 39.2149C199.833 38.2849 399.667 36.4249 599.5 36.4249C799.333 36.4249 999.167 38.2849 1099.08 39.2149L1199 40.1449V29.6049L1099.08 28.6749C999.167 27.7449 799.333 25.8849 599.5 25.4199C399.667 24.9549 199.833 25.8849 99.9167 26.3499L0 26.8149V40.1449Z"
              fill="#80CCF6"
            />
          </g>
        </g>
        <defs>
          <filter
            id="filter0_i_210_468"
            x="0"
            y="0"
            width="1199"
            height="44.145"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
            />
            <feBlend
              mode="normal"
              in2="shape"
              result="effect1_innerShadow_210_468"
            />
          </filter>
          <filter
            id="filter1_i_210_468"
            x="0"
            y="25.2932"
            width="1199"
            height="18.8518"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
            />
            <feBlend
              mode="normal"
              in2="shape"
              result="effect1_innerShadow_210_468"
            />
          </filter>
        </defs>
      </svg>

      {/* Layout main */}
      <div className="container mt-[100px] mx-auto">
        <BannerText></BannerText>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 mt-[100px]">
          {/* Promociones */}
          <div className="row-span-2 content-center p-10 gap-4">
            <div className="text-4xl mb-5">Promociones</div>
            <div className="grid grid-cols-subgrid gap-8 pe-[5rem]">
              <div className="col-start-1 p-0 text-[#E9E9E9] w-10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </div>
              <div className="col-start-2 text-[#B3B3B3] w-10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </div>
              <div className="col-start-3 text-[#1E1E1E] w-10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Cards promociones */}
          <div className="row-span-2 p-1">
            <button className="rounded-[40px] bg-[#F9F9F9] w-full h-[11.75rem] border border-[#F9F9F9] hover:border-[#4CA7EB]">
              <div className="grid grid-rows-3 gap-2">
                <span className="text-4xl font-semibold">25%</span>
                <span className="text-2xl font-normal text-[#656464]">
                  Descuento
                </span>
                <span className="text-xl">En tu primera visita</span>
              </div>
            </button>
          </div>
          <div className="row-span-2 p-1">
            <button className="rounded-[40px] bg-[#F9F9F9] w-full h-[11.75rem] border border-[#F9F9F9] hover:border-[#4CA7EB]">
              <div className="grid grid-rows-3 gap-2">
                <span className="text-4xl font-semibold">15%</span>
                <span className="text-2xl font-normal text-[#656464]">
                  Descuento
                </span>
                <span className="text-xl">En tu primera visita</span>
              </div>
            </button>
          </div>
          <div className="row-span-2 p-1">
            <button className="rounded-[40px] bg-[#F9F9F9] w-full h-[11.75rem] border border-[#F9F9F9] hover:border-[#4CA7EB]">
              <div className="grid grid-rows-3 gap-2">
                <span className="text-4xl font-semibold">10%</span>
                <span className="text-2xl font-normal text-[#656464]">
                  Descuento
                </span>
                <span className="text-xl">En tu primera visita</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
