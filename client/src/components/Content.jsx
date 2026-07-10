import React, { useEffect, useState } from "react";
import api, { getFileUrl } from "../api/api";

const Content = () => {
  const [spaces, setSpaces] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api.get("/content-images").then((res) => setSpaces(res.data)).catch(() => {});
    api.get("/testimonials").then((res) => setTestimonials(res.data)).catch(() => {});
  }, []);

  return (
    <div className="bg-bg flex flex-col items-center justify-center py-20 px-6 sm:px-12">

      {/* ====== MY CONTENT SPACE ====== */}
      <h1 className="font-alex-brush text-ink-soft text-[clamp(3rem,10vw,8rem)] leading-none text-center">
        My Content space
      </h1>

      <div className="h-10 sm:h-14 md:h-16" />

      <p className="font-sans text-ink text-xs sm:text-sm md:text-base text-center leading-relaxed tracking-wide max-w-[85vw] sm:max-w-xl md:max-w-2xl mt-6">
        My space is all about light, coziness, and style. Every frame I create
        for collaborations is shot in a thoughtfully designed setting that
        emphasizes natural light, a harmonious background, and aesthetic
        details. Here, your products will shine in the best possible way -
        whether it's skincare, fashion, or lifestyle. In this space, I
        bring stories to life and evoke emotions through content that resonates.
      </p>

      <div className="h-10 sm:h-14" />

      {/* Content Space Images */}
      <div className="flex flex-wrap justify-center w-full max-w-6xl mx-auto">
        {spaces.map((space) => (
          <div
            key={space._id}
            className="aspect-3/4 w-[calc(50%-4px)] sm:w-[calc(33%-6px)] md:w-[calc(25%-6px)] bg-neutral-800 relative group overflow-hidden rounded-sm"
          >
            <img
              src={getFileUrl(space.imageUrl)}
              alt="Content space"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      <div className="h-20 sm:h-24 md:h-28" />

      {/* ====== CLIENT TESTIMONIALS ====== */}
      <h1 className="font-cutive text-ink text-4xl sm:text-5xl leading-none text-center">
        CLIENT TESTIMONIALS
      </h1>

      <div className="h-10 sm:h-14" />

      {/* Testimonial Boxes */}
      <div className="flex flex-wrap justify-center gap-6 sm:gap-8 w-full max-w-5xl mx-auto">
        {testimonials.map((t) => (
          <div
            key={t._id}
            className="bg-[#d8d8d8] rounded-xl p-4 sm:p-6 lg:p-8 flex flex-col items-center text-center gap-3 w-[80%] sm:w-[calc(50%-16px)] lg:w-[calc(33%-22px)] shadow-sm"
          >
            <span className="font-serif text-ink-soft text-5xl leading-none">"</span>
            <p className="font-sans text-ink text-xs sm:text-sm leading-relaxed">{t.text}</p>
            <div className="mt-2">
              <p className="font-sans font-bold text-ink text-sm tracking-wide">{t.name}</p>
              <p className="font-sans text-ink-soft text-xs tracking-widest uppercase">{t.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="h-30 sm:h-32 md:h-34" />

    </div>
  );
};

export default Content;
