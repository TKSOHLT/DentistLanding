import { useEffect } from "react";
import anime from "animejs";

export default function Home() {
  const lblHome = "MEGADENT";
  //Src images
  const srcTooth3d = "../../../../images/home/tooth3d.png";
  const srcToothBrush = "../../../../images/home/toothbrush.png";
  const srcToothBrushes = "../../../../images/home/toothbrushes.png";
  const srcToothpaste = "../../../../images/home/toothpaste.png";

  //Animaciones segùn el scroll en las imagenes del home
  const handleScroll = () => {
    //scroll
    const scroll = window.scrollY / 5;

    if (scroll <= 148) {
      //images
      const toothTopLeft = document.getElementById("toothTopLeft"); // -50px, -200px initial
      toothTopLeft.style.transform = `translate(-50px, calc(-200px - ${scroll}px))`;

      const toothTopBottom = document.getElementById("toothTopBottom"); // 100px, -50px initial
      toothTopBottom.style.transform = `translate(calc(100px + ${
        scroll / 2
      }px), calc(-50px - ${scroll * 2}px))`;

      const toothTopRight = document.getElementById("toothTopRight"); // 250px, -150px initial
      toothTopRight.style.transform = `translate(calc(250px + ${scroll}px), calc(-150px - ${
        scroll / 10
      }px))`;

      const toothBottomRight = document.getElementById("toothBottomRight"); // 100px, 150px initial
      toothBottomRight.style.transform = `translate(calc(100px + ${scroll}px), calc(150px + ${scroll}px))`;

      const toothBottomLeft = document.getElementById("toothBottomLeft"); // -120px, 150px initial
      toothBottomLeft.style.transform = `translate(calc(-120px - ${scroll}px), calc(150px + ${scroll}px))`;

      const toothBrush = document.getElementById("toothBrush"); // -340px, -100px initial
      toothBrush.style.transform = `translate(calc(-340px - ${scroll}px), calc(-100px - ${
        scroll / 10
      }px))`;

      const toothBrushes = document.getElementById("toothBrushes"); // -200px, -270px initial
      toothBrushes.style.transform = `translate(calc(-200px - ${scroll}px), calc(-270px - ${scroll}px))`;

      const toothPaste = document.getElementById("toothPaste"); // 350px, 120px initial
      toothPaste.style.transform = `translate(calc(350px + ${scroll}px), calc(120px + ${
        scroll / 10
      }px))`;
    }
  };

  const initPositionImages = () => {
    const width = window.innerWidth;
    console.log(width);
    //images
    const toothTopLeft = document.getElementById("toothTopLeft"); // -50px, -200px initial
    const toothTopBottom = document.getElementById("toothTopBottom"); // 100px, -50px initial
    const toothTopRight = document.getElementById("toothTopRight"); // 250px, -150px initial
    const toothBottomRight = document.getElementById("toothBottomRight"); // 100px, 150px initial
    const toothBottomLeft = document.getElementById("toothBottomLeft"); // -120px, 150px initial
    const toothBrush = document.getElementById("toothBrush"); // -340px, -100px initial
    const toothBrushes = document.getElementById("toothBrushes"); // -200px, -270px initial
    const toothPaste = document.getElementById("toothPaste"); // 350px, 120px initial

    const scroll = 50;

    if (width <= 768) {
      toothTopLeft.style.transform = `translate(-50px, calc(-200px - ${scroll}px))`;
      toothTopBottom.style.transform = `translate(calc(100px + ${
        scroll / 2
      }px), calc(-50px - ${scroll * 2}px))`;
      toothTopRight.style.transform = `translate(calc(250px + ${scroll}px), calc(-150px - ${
        scroll / 10
      }px))`;
      toothBottomRight.style.transform = `translate(calc(100px + ${scroll}px), calc(150px + ${scroll}px))`;
      toothBottomLeft.style.transform = `translate(calc(-120px - ${scroll}px), calc(150px + ${scroll}px))`;
      toothBrush.style.transform = `translate(calc(-340px - ${scroll}px), calc(-100px - ${
        scroll / 10
      }px))`;
      toothBrushes.style.transform = `translate(calc(-200px - ${scroll}px), calc(-270px - ${scroll}px))`;
      toothPaste.style.transform = `translate(calc(350px + ${scroll}px), calc(120px + ${
        scroll / 10
      }px))`;
    }
    // toothTopLeft.style.transform = `translate(-50px, calc(-200px - ${scroll}px))`;
    // toothTopBottom.style.transform = `translate(calc(100px + ${scroll/2}px), calc(-50px - ${scroll * 2}px))`;
    // toothTopRight.style.transform = `translate(calc(250px + ${scroll}px), calc(-150px - ${scroll/10}px))`;
    // toothBottomRight.style.transform = `translate(calc(100px + ${scroll}px), calc(150px + ${scroll}px))`;
    // toothBottomLeft.style.transform = `translate(calc(-120px - ${scroll}px), calc(150px + ${scroll}px))`;
    // toothBrush.style.transform = `translate(calc(-340px - ${scroll}px), calc(-100px - ${scroll / 10}px))`;
    // toothBrushes.style.transform = `translate(calc(-200px - ${scroll}px), calc(-270px - ${scroll}px))`;
    // toothPaste.style.transform = `translate(calc(350px + ${scroll}px), calc(120px + ${scroll / 10}px))`;
  };

  useEffect(() => {
    //Listener de scroll
    window.addEventListener("scroll", handleScroll);

    initPositionImages();
    // Se remueve el listener cuando se desmonta el componente
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    //Se obtienen todas las coincidencias de clases el-x
    var els = document.querySelectorAll('[class*="el-"]');

    //animación de inicio para texto megadent
    anime({
      targets: els,
      translateY: function (el, i) {
        return i % 2 === 0 ? [50, 0] : [-50, 0]; // Si es par inicia desde el bottom, caso contrario en top
      },
      opacity: [0, 1],
      easing: "easeInOutBounce",
      duration: 200,
      delay: anime.stagger(100),
    });
  }, []);

  return (
    <>
      <section id="inicio" className="motion-reduce:min-h-0 sm:min-h-[calc(100vh+1000px)]">
        <div className="sticky top-0">
          <div
            className="relative h-screen overflow-hidden"
            style={{
              background:
                "radial-gradient(circle at 30% center, #627ad0, #3d5bc7)",
              backgroundImage:
                'url("/images/home/blob-scene-haikei.svg")',
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Dentist text */}
            <div className="absolute inset-0 z-10 flex overflow-hidden">
              <div className="relative m-auto">
                <div className="relative flex items-center">
                  {/* Contenedores de texto */}
                  <h1 className="relative text-center">
                    <span>
                      {Array.from(lblHome).map((letter, index) => (
                        <span
                          key={index}
                          className={`relative inline-flex transition font-semibold text-white text-6xl xl:text-9xl lg:text-8xl md:text-6xl el-${index} opacity-0`}
                          style={{
                            fontFamily: "Inter, sans-serif",
                            zIndex: letter === "E" ? 50 : 0,
                          }}
                        >
                          {letter}
                        </span>
                      ))}
                    </span>
                  </h1>

                  {/* Contenedores de imagenes */}
                  {/* Diente (top-left)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div
                      id="toothTopLeft"
                      className="image duration-500 hover:scale-110 active:scale-95 transition-transform"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(-50px, -200px)",
                      }}
                    >
                      <img
                        src={srcTooth3d}
                        alt="tooth"
                        className="rotate-180 "
                        style={{ width: "102px", height: "122px" }}
                      />
                    </div>
                  </div>

                  {/* Diente (top-bottom)*/}
                  <div className="absolute flex w-full justify-center transition-all z-10">
                    <div
                      id="toothTopBottom"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(100px, -50px)",
                      }}
                    >
                      <img
                        src={srcTooth3d}
                        alt="tooth"
                        className="rotate-[220deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "102px", height: "122px" }}
                      />
                    </div>
                  </div>

                  {/* Diente (top-right)*/}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div
                      id="toothTopRight"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(250px, -150px)",
                      }}
                    >
                      <img
                        src={srcTooth3d}
                        alt="tooth"
                        className="rotate-[320deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "102px", height: "122px" }}
                      />
                    </div>
                  </div>

                  {/* Diente */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div
                      id="toothBottomRight"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(100px, 150px)",
                      }}
                    >
                      <img
                        src={srcTooth3d}
                        alt="tooth"
                        className="rotate-[340deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "102px", height: "122px" }}
                      />
                    </div>
                  </div>

                  {/* Diente */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div
                      id="toothBottomLeft"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(-120px, 150px)",
                      }}
                    >
                      <img
                        src={srcTooth3d}
                        alt="tooth"
                        className="rotate-[35deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "102px", height: "122px" }}
                      />
                    </div>
                  </div>

                  {/* Cepillo dental */}
                  <div className="absolute flex w-full justify-center transition-all z-10">
                    <div
                      id="toothBrush"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(-340px, -100px)",
                      }}
                    >
                      <img
                        src={srcToothBrush}
                        alt="tooth"
                        className="rotate-[360deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "207px", height: "350px" }}
                      />
                    </div>
                  </div>

                  {/* Cepillos dentales */}
                  <div className="absolute flex w-full justify-center transition-all">
                    <div
                      id="toothBrushes"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(-200px, -270px)",
                      }}
                    >
                      <img
                        src={srcToothBrushes}
                        alt="tooth"
                        className="rotate-[10deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "268px", height: "400px" }}
                      />
                    </div>
                  </div>

                  {/* Pasta dental */}
                  <div className="absolute flex w-full justify-center transition-all z-10">
                    <div
                      id="toothPaste"
                      className="image duration-500"
                      style={{
                        translate: "none",
                        rotate: "none",
                        scale: "none",
                        transform: "translate(350px, 120px)",
                      }}
                    >
                      <img
                        src={srcToothpaste}
                        alt="tooth"
                        className="rotate-[10deg] hover:scale-110 active:scale-95 transition-transform"
                        style={{ width: "414px", height: "359px" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
