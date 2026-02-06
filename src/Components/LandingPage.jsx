import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import TalhaNisarPic4 from "../Assets/TalhaNisarPic4.jpeg";
import TalhaNisarPic2 from "../Assets/TalhaNisarPic2.jpeg";
import TalhaNisarPic3 from "../Assets/TalhaNisarPic3.jpeg";

const LandingPage = () => {
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from("#nav h3", {
        y: -50,
        opacity: 0,
        delay: 0.2,
        duration: 0.8,
        stagger: 0.3,
      });
      tl.from("#nav a", {
        y: -50,
        opacity: 0,
        delay: 0.2,
        duration: 0.8,
        stagger: 0.3,
      });
      tl.from("h1", {
        x: -500,
        opacity: 0,
        duration: 0.8,
        stagger: 0.4,
      });

      tl.from("img", {
        x: 100,
        rotate: 45,
        opacity: 0,
        duration: 0.5,
        stagger: 0.5,
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={mainRef}
      data-scroll data-scroll-section data-scroll-speed="-.3"
      className="w-full h-screen bg-[#222] text-white font-[Gilroy] relative overflow-hidden font-[neue2]"
    >
      <div
        id="nav"
        className="flex items-center justify-between h-[60px] px-[30px]"
      >
        <h3 className="text-[3.5vw] w-96 sm:text-[18px] uppercase font-normal">
          Talha Nisar
        </h3>

        <div className="flex items-center gap-[1.5vw] sm:gap-[30px]">
          <a href="#" className="text-[3.5vw] sm:text-[18px] uppercase font-normal cursor-pointer">Instagram</a>
          <a href="#" className="text-[3.5vw] sm:text-[18px] uppercase font-normal cursor-pointer">Facebook</a>
          <a href="#" className="text-[3.5vw] sm:text-[18px] uppercase font-normal cursor-pointer">X</a>
        </div>
      </div>

      <h1 className="text-[18vw] sm:text-[150px] uppercase font-normal leading-[120px] sm:w-[80%] ml-[6%] sm:ml-[10%] mt-[35vw] sm:mt-[180px] relative z-[9]">
        Hello I'm
      </h1>

      <h1 className="text-[18vw] mt-[-9%] sm:mt-2 sm:text-[150px] uppercase font-normal leading-[120px] sm:w-[80%] ml-[8%] sm:ml-[10%] text-center relative z-[9]">
        Talha
      </h1>

      <h1 className="text-[18vw] mt-[-9%] sm:mt-2 sm:text-[150px] uppercase font-normal leading-[120px] sm:w-[80%] ml-[30%] sm:ml-[20%] text-center relative z-[9]">
        Nisar
      </h1>

      <img
        src={TalhaNisarPic2}
        alt=""
        className="h-[40vh] sm:h-[400px] absolute top-[30%] left-[30%] sm:top-[12%] sm:left-[40%] rotate-[8deg]"
      />

      <img
        src={TalhaNisarPic3}
        alt=""
        className="h-[40vh] sm:h-[400px] absolute top-[30%] left-[30%] sm:top-[12%] sm:left-[40%] rotate-[15deg]"
      />

      <img
        src={TalhaNisarPic4}
        alt=""
        className="h-[40vh] sm:h-[400px] absolute top-[30%] left-[30%] sm:top-[12%] sm:left-[40%]"
      />
    </div>
  );
};

export default LandingPage;