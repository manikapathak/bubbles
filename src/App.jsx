import { useEffect, useRef } from "react";
import "./App.css"; // this will hold custom CSS for goo filter etc.
import Navbar from "./components/Navbar";

function App() {
  const interBubbleRef = useRef(null);

  useEffect(() => {
    const interBubble = interBubbleRef.current;
    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;

    function move() {
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      if (interBubble)
        interBubble.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`;
      requestAnimationFrame(move);
    }

    const mouseMove = (e) => {
      tgX = e.clientX;
      tgY = e.clientY;
    };

    window.addEventListener("mousemove", mouseMove);
    move();

    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden relative">
      {/* <Navbar/><Navbar/> */}
      <div className="text-container absolute inset-0 flex justify-center items-center text-white text-[96px] z-10">
        <div className="flex flex-col items-center w-fit h-auto">
          <img src="src/assets/logo.png" alt="Logo" className="h-80 w-auto object-contain pb-2" />
          <h1 className="text-4xl leading-none opacity-75 font-gruppo pt-0.5">BUILDING EXPERIENCES</h1>
      </div>
    </div>

      <svg className="fixed w-0 h-0">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="gradient-bg w-full h-full absolute top-0 left-0 bg-black">
        <div className="gradients-container w-full h-full" style={{ filter: "url(#goo) blur(40px)" }}>
          <div className="g1 blob" />
          <div className="g2 blob" />
          <div className="g3 blob" />
          <div className="g4 blob" />
          <div className="g5 blob" />
          <div ref={interBubbleRef} className="interactive blob" />
        </div>
      </div>
    </div>
  );
}

export default App;
