import React, { useEffect, useState } from "react";
import api, { getFileUrl } from "../api/api";

function LaptopMockup({ name, photo }) {
  return (
    <div className="shrink-0 w-[clamp(320px,44vw,620px)] relative scale-[0.7] sm:scale-100 origin-bottom translate-x-4 sm:translate-x-0">
      <div className="absolute bottom-full left-4/9 -translate-x-1/2 mb-4 sm:mb-6 md:mb-8 font-serif font-bold tracking-[0.12em] whitespace-nowrap text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-ink z-30">
        {name}
      </div>

      <div
        className="font-serif font-semibold text-ink select-none pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 sm:mr-4 md:mr-6 rotate-180"
        style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          fontSize: "clamp(2.8rem,9vw,7.5rem)",
          lineHeight: 0.85,
          letterSpacing: "-0.04em",
        }}
      >
        UGC
      </div>

      <div
        className="w-full bg-[#111] rounded-t-[25px] border-[3px] border-t-white border-r-white border-l-white overflow-hidden"
        style={{ aspectRatio: "15/10", boxShadow: "0 8px 40px rgba(0,0,0,.35)" }}
      >
        <img src={photo} alt="Profile" className="w-full h-9/5 -translate-y-2 sm:-translate-y-10 object-center" />
      </div>

      <div
        className="rounded-b-sm mx-auto"
        style={{ width: "108%", marginLeft: "-4%", height: 8, background: "linear-gradient(to bottom,#888,#ccc 40%,#999)" }}
      />
      <div
        className="mx-auto rounded-b-lg"
        style={{ width: "60%", height: 5, background: "linear-gradient(to bottom,#aaa,#ccc)" }}
      />

      <div
        className="font-serif font-semibold leading-none pointer-events-none text-ink text-center absolute top-full left-1/2 -translate-x-1/2 mt-4 sm:mt-6 md:mt-8 z-20"
        style={{ fontSize: "clamp(3.5rem,12vw,10rem)", letterSpacing: "-0.03em" }}
      >
        Port<span className="font-script">folio</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const [hero, setHero] = useState(null);

  useEffect(() => {
    api.get("/hero").then((res) => setHero(res.data)).catch(() => {});
  }, []);

  if (!hero) return null;

  return (
    <section
      className="relative bg-bg 
    min-h-[400px] 
      sm:min-h-[580px] 
      md:min-h-[640px] 
      lg:min-h-[720px] 
      xl:min-h-[800px] 
    flex flex-col items-center justify-start 
    px-4 sm:px-6 md:px-12 
    pt-10 sm:pt-14 md:pt-20 lg:pt-24
    pb-64 sm:pb-80 md:pb-96"
    >
      <div className="flex flex-col items-center justify-center w-full max-w-7xl translate-y-20 sm:translate-y-20 md:translate-y-35">
        <div className="w-full flex items-center justify-center">
          <div className="flex items-end justify-center flex-1">
            <LaptopMockup name={hero.name} photo={getFileUrl(hero.profilePhoto)} />
          </div>
        </div>
      </div>
    </section>
  );
}
