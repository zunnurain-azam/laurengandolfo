import React, { useEffect, useState } from "react";
import { FaEnvelope, FaInstagram, FaTiktok, FaThreads } from "react-icons/fa6";
import api, { getFileUrl } from "../api/api";

const About = () => {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    api.get("/about").then((res) => setAbout(res.data)).catch(() => {});
  }, []);

  if (!about) return null;

  return (
    <section className="relative bg-bg py-16 px-6 sm:px-10 md:px-16">
      {/* ====== HEADING: ABOUT me ====== */}
      <div className="flex flex-col items-center gap-4 mb-12 md:mb-16">
        <h1 className="font-serif font-bold tracking-[0.25em] uppercase text-ink text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none text-center">
          ABOUT
          <span
            className="font-alex-brush font-normal tracking-normal normal-case text-ink-soft ml-2 inline-block -translate-y-2 sm:-translate-y-4"
            style={{ fontSize: "0.65em" }}
          >
            me
          </span>
        </h1>

        <div className="flex items-center gap-2 text-ink font-sans text-sm sm:text-base bg-ink/5 px-4 py-1.5 rounded-full">
          <span className="text-base">📍</span>
          <span className="tracking-widest uppercase text-xs sm:text-sm font-medium">
            {about.location}
          </span>
        </div>
      </div>

      <div className="h-5 sm:h-7 md:h-9" />

      {/* ====== MAIN ROW ====== */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-15 max-w-5xl mx-auto w-full md:translate-x-35">
        {/* Left: Arched Photo Frame */}
        <div className="shrink-0 w-44 sm:w-48 lg:w-55">
          <div
            className="w-full overflow-hidden bg-ink/10 border border-ink/10"
            style={{ borderRadius: "240px 240px 0 0", aspectRatio: "3/5" }}
          >
            <img src={getFileUrl(about.photo)} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Center: Text Content */}
        <div className="w-full max-w-[65vw] md:w-auto flex flex-col items-center justify-center text-center px-4 font-sans text-ink text-xs sm:text-sm md:text-base leading-normal mx-auto">
          <p className="max-w-md mx-auto">{about.paragraph1}</p>
          <br />
          <p className="max-w-md mx-auto mt-4">{about.paragraph2}</p>
          <br />
          <p className="font-bold max-w-md mx-auto mt-6">{about.closingLine}</p>
        </div>

        {/* Right: Socials */}
        <div className="flex flex-col md:flex-col items-center gap-3 justify-center mt-4 md:mt-0">
          <div className="font-alex-brush text-ink text-5xl sm:text-6xl md:mb-2 lowercase">
            socials
          </div>

          <div className="flex flex-row md:flex-col items-center gap-3">
            {about.socials?.email && (
              <a href={`mailto:${about.socials.email}`} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                style={{ background: "#EA4335" }}>
                <FaEnvelope className="w-5 h-5 text-white" />
              </a>
            )}
            {about.socials?.instagram && (
              <a href={about.socials.instagram} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}>
                <FaInstagram className="w-5 h-5 text-white" />
              </a>
            )}
            {about.socials?.tiktok && (
              <a href={about.socials.tiktok} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                style={{ background: "#010101" }}>
                <FaTiktok className="w-5 h-5 text-white" />
              </a>
            )}
            {about.socials?.threads && (
              <a href={about.socials.threads} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                style={{ background: "#000000" }}>
                <FaThreads className="w-5 h-5 text-white" />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="h-30 sm:h-32 md:h-34" />
    </section>
  );
};

export default About;
