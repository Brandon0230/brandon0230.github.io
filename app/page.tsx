
"use client";

import { useEffect, useRef } from "react";

const colors = ["#15ecc5", "#2a65d2", "#f47fb4"];

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Contact Me", "/contact"],
];

const section = "flex min-h-screen flex-col items-center justify-center px-6 py-20";

export default function Home() {
  //Create a ref to the canvas element
  const ref = useRef<HTMLCanvasElement>(null);
//Use useEffect to run the animation code after the component mounts
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = time * 0.00055; // speed of waves
      for (let i = 0; i < 25; i++) { // number of lines
        ctx.beginPath();
        for (let x = 0; x <= canvas.width + 10; x += 10) {
          const y =
            canvas.height * (0.45 + i * 0.032) +
            Math.sin(x * 0.006 + t + i * 0.35) * 45 +
            Math.sin(x * 0.0023 - t * 1.4 + i * 0.2) * 55;
            //Uses sin(x*C+-t)*A to create different waves without overlapping. C controls the frequency, t controls the speed, and A controls the amplitude.
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.35;
        ctx.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    //Resize the canvas to fill the window and restart the animation
    const resize = () => {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
      cancelAnimationFrame(frame);
      draw(performance.now());
    };
    //Add event listener for window resize and call the resize function
    addEventListener("resize", resize);
    resize();
    return () => {
      removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    // Renders the canvas and the navigation bar
    <div className="relative isolate bg-[#101a3a] text-center text-[#f2f5ff]">
      <style>{"html { scroll-behavior: smooth; }"}</style>
      <canvas ref={ref} aria-hidden="true" className="fixed inset-0 -z-10" />
    
      <nav className="fixed inset-x-0 top-0 z-10 flex flex-wrap justify-center gap-x-8 gap-y-2 bg-[#101a3a]/80 px-4 py-4 font-bold backdrop-blur">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="hover:text-[#15ecc5]">
            {label}
          </a>
        ))}
      </nav>

      <section id="home" className={section}>
        <div
          role="img"
          aria-label="Brandon Peters"
          className="relative flex h-[180px] w-[180px] items-center justify-center overflow-hidden rounded-full border-4 border-[#15ecc5] bg-[#1d2b5c] text-6xl font-bold">
          BP
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url(/images/BPETERS.jpg)" }}/>
        </div>
        <h1 className="mt-6 text-5xl font-bold sm:text-8xl">Brandon Peters</h1>
        <p className="mt-3 mb-8 text-2xl text-[#b9c4ee]">Software Engineer</p>
        <a
          href="https://github.com/brandon0230"
          className="rounded-full bg-[#f2f5ff] px-6 py-3 font-bold text-[#101a3a] hover:bg-[#15ecc5]"
        >
          View my GitHub
        </a>
      </section>
    </div>
  );
}