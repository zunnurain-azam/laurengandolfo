import React from 'react'
import { FaEnvelope, FaInstagram, FaTiktok } from 'react-icons/fa'
import { FaThreads } from 'react-icons/fa6'

const Contact = () => {
  return (
    <section className="bg-bg py-16 px-6 sm:px-10 md:px-16 flex flex-col items-center">

      {/* HEADING */}
      <div className="flex flex-col items-center mb-8">
        <h1 className="font-alex-brush text-ink-soft text-[clamp(3rem,8vw,7rem)] leading-none text-center">
          Contact Us
        </h1>
        <p className="font-sans text-ink text-xs sm:text-sm md:text-base tracking-[0.4em] uppercase mt-2">
          Get In Touch
        </p>
      </div>

      <div className="h-8 sm:h-10 md:h-12" />

      {/* MAIN ROW */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-10 md:gap-16 w-full max-w-5xl mx-auto">

        {/* LEFT */}
        <div className="flex flex-col gap-6 flex-1 text-center md:text-left items-center md:items-start">

          <p className="font-serif italic text-ink text-lg sm:text-xl md:text-2xl leading-snug uppercase">
            Let's team up and create something truly amazing together!
          </p>

          <p className="font-sans text-ink-soft text-sm sm:text-base leading-relaxed max-w-md">
            Please feel free to get in touch at your convenience to discuss future collaboration. I look forward to work with you.
          </p>

          <a href="mailto:laurencolenic@gmail.com" className="font-sans text-ink text-sm underline underline-offset-4 hover:text-rose transition-colors duration-300">
            laurencolenic@gmail.com
          </a>

          <div className="flex items-center justify-center md:justify-start gap-4">

            {/* Gmail */}
            <a 
              href="mailto:laurencolenic@gmail.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300" 
              style={{ background: "#EA4335" }}
            >
              <FaEnvelope className="w-5 h-5 text-white" />
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/laurenlunify?igsh=NjZqZGdpN2YzeTFv" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300" 
              style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}
            >
              <FaInstagram className="w-5 h-5 text-white" />
            </a>

            {/* TikTok */}
            <a 
              href="https://www.tiktok.com/%40laurenlunify?_r=1&_t=ZP-97aSxK4vie6" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300" 
              style={{ background: "#010101" }}
            >
              <FaTiktok className="w-5 h-5 text-white" />
            </a>

            {/* Threads */}
            <a 
              href="https://www.threads.com/@laurenlunify" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300" 
              style={{ background: "#000000" }}
            >
              <FaThreads className="w-5 h-5 text-white" />
            </a>

          </div>
        </div>

        {/* RIGHT: Photo */}
        <div className="shrink-0 w-[200px] sm:w-[240px] md:w-[300px]">
          <div className="w-full overflow-hidden bg-ink/10" style={{ borderRadius: "50% 50% 50% 50% / 50% 50% 50% 50%", aspectRatio: "3/4" }}>
            <img src="/profile.jpeg" alt="Lauren" className="w-full h-full object-cover" />
          </div>
        </div>

      </div>

      <div className="h-16 sm:h-20" />

    </section>
  )
}

export default Contact