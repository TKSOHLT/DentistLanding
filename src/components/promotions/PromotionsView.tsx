import BannerText from './components/BannerText.js';
import PromotionsSection from './components/PromotionsSection.js';

export default function Us() {
  return (
    <section id="promociones">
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
          <filter id="filter0_i_210_468" x="0" y="0" width="1199" height="44.145" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
            <feBlend mode="normal" in2="shape" result="effect1_innerShadow_210_468" />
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
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
            <feOffset dy="4" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
            <feBlend mode="normal" in2="shape" result="effect1_innerShadow_210_468" />
          </filter>
        </defs>
      </svg>

      {/* Layout main */}
      <div className="container mt-[100px] mx-auto">
        <BannerText></BannerText>
        <PromotionsSection />
      </div>
    </section>
  );
}
