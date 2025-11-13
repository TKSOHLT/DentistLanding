import { useState, useEffect } from "react";

export default function Topbar() {
  //Desktop
  const [isToggled, setIsToggled] = useState(false);
  //Mobile
  const [menuOpen, setMenuOpen] = useState(false);

  //==============================
  //Mobile
  //==============================
  const toggleMobileMenu = () => {
    setMenuOpen(!menuOpen);
  };

  //==============================
  //Desktop
  //==============================
  //Controladlor de eventos scroll
  const handleScroll = () => {
    if (window.scrollY > 12) {
      setIsToggled(true);
    } else {
      setIsToggled(false);
    }
  };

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
    {/* Desktop */}
      <header
        id="topbar"
        className={`fixed inset-x-0 top-0 z-40 h-[45px] grid-cols-[auto_1fr_auto] rounded-full transition-all duration-500 xl:grid 2xl:h-[52px] px-3 hidden md:grid
        ${
          isToggled ? "mx-12 my-2 bg-white px-6 shadow-lg shadow-pink/10" : ""
        }`}
      >
        {/* Logo */}
        <img
          className="mt-2"
          src='../../../../images/home/tooth3d.png'
          alt="Ouroboros"
          width="20px"
        />

        {/* nav menú */}
        <div className={`flex justify-center items-center w-full h-full space-x-4 ${isToggled ? "text-black" : "text-white"}`}>
        {/* <div className="flex w-full space-x-4 inset-x-0 inset-y-0"> */}
          <a href="#inicio" className="rounded-md px-3 py-2 text-base font-medium hover:bg-stone-950 hover:text-white transition-all duration-350">Inicio</a>
          <a href="#promociones" className="rounded-md px-3 py-2 text-base font-medium hover:bg-stone-950 hover:text-white transition-all duration-350">Promociones</a>
          <a href="#servicios" className="rounded-md px-3 py-2 text-base font-medium hover:bg-stone-950 hover:text-white transition-all duration-350">Servicios</a>
          <a href="#nosotros" className="rounded-md px-3 py-2 text-base font-medium hover:bg-stone-950 hover:text-white transition-all duration-350">Nosotros</a>
          <a href="#contacto" className="rounded-md px-3 py-2 text-base font-medium hover:bg-stone-950 hover:text-white transition-all duration-350">Contacto</a>
        </div>

        {/* Logo */}
        <img
          className="transition-all duration-500"
          src='../../../../images/home/tooth3d.png'
          alt="Ouroboros"
          width="40px"
          style={{ opacity: isToggled ? 100 : 0 }}
        />
      </header>

      {/* Logo en grande cuando el usuario esta en el top */}
      <div
        className={`fixed top-3 right-3 z-10 hidden transition duration-500 xl:block`}
      >
        <img
          src='../../../../images/home/tooth3d.png'
          alt="Ouroboros"
          width="100px"
          style={{ opacity: isToggled ? 0 : 100 }}
          className="transition-all duration-500"
        />
      </div>

    {/* Mobile */}
      <div className="transition-all">
        <div className="fixed inset-x-0 top-0 z-40 flex h-[60px] items-center justify-center md:hidden">
          <button className="bg-indigo-500 opacity-100 rounded-full w-20 h-7 text-white" onClick={toggleMobileMenu}>
            { menuOpen ? "Cerrar" : "Menú" }
          </button>
        </div>

        <div className={`fixed bg-white px-4 inset-0 z-30 block h-full w-full overflow-y-auto bg-rich-blue pt-20 md:hidden ${menuOpen ? 'opacity-100' : 'opacity-0 invisible'}  duration-500`}>
          <a href="#" className="mt-6 block pb-6 font-display text-xl text-center uppercase">Inicio</a>
          <a href="#" className="mt-6 block pb-6 font-display text-xl text-center uppercase">Nosotros</a>
          <a href="#" className="mt-6 block pb-6 font-display text-xl text-center uppercase">Servicios</a>
          <a href="#" className="mt-6 block pb-6 font-display text-xl text-center uppercase">Promociones</a>
          <a href="#" className="mt-6 block pb-6 font-display text-xl text-center uppercase">Contacto</a>
        </div>
      </div>
    </>
  );
}
