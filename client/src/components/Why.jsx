import React from 'react'

const Why = () => {
  return (
    <>
      {/* 
        Mobile par poore content ko thoda right side push karne ke liye:
        - `pl-10 pr-4` lagaya (left par padding zyada hai taake right ki taraf shift ho).
        - `items-end sm:items-stretch` se mobile par elements right align honge.
      */}
      <div className="bg-bg flex flex-col sm:flex-row items-center sm:items-stretch justify-center gap-4 sm:gap-6 sm:px-10 md:px-16 py-16 sm:py-20">

        {/* ====== WHY ME ====== */}
        <div
          className="bg-[#ffeecf] text-[#5c4d44] flex flex-col items-center justify-center px-8 sm:px-12 py-20 md:py-24 flex-1 min-h-[500px] sm:min-h-[550px] max-w-[85vw] sm:max-w-md md:max-w-lg ml-auto mr-0 sm:mx-auto shadow-lg"
          style={{ borderRadius: "240px 240px 0 0" }}
        >
          <h2 className="font-serif text-ink text-4xl sm:text-5xl md:text-6xl mb-8 sm:mb-10" style={{ fontStyle: "italic" }}>
            why me?
          </h2>
          <div className="h-10 sm:h-14" />
          <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-center max-w-[80%] sm:max-w-[85%] mx-auto">
            I create content that <strong>aligns with your marketing strategy</strong>,
            crafting <strong>captivating</strong>, <strong>high-quality</strong>, and adaptable-to-trends
            content that resonates with your audience and drives <strong>conversions</strong>
          </p>
        </div>

        {/* ====== WHY UGC ====== */}
        {/* 
          - `rotate-180 sm:rotate-0` se yeh box mobile par 180 degree ghoom jayega aur desktop par seedha rahega.
          - `mt-8 sm:mt-0` vertical gap ke liye.
        */}
        <div
          className="bg-[#ffeecf] text-[#5c4d44] flex flex-col items-center justify-center px-8 sm:px-12 py-20 md:py-24 flex-1 min-h-[500px] sm:min-h-[550px] max-w-[85vw] sm:max-w-md md:max-w-lg ml-auto mr-0 sm:mx-auto shadow-lg mt-8 sm:mt-0 rotate-180 sm:rotate-0"
          style={{ borderRadius: "240px 240px 0 0" }}
        >
          {/* Inner content ko wapas `rotate-180 sm:rotate-0` diya taake box ulta ho magar text parhne mein seedha aaye */}
          <div className="flex flex-col items-center justify-center w-full rotate-180 sm:rotate-0">
            <h2 className="font-serif text-ink text-4xl sm:text-5xl md:text-6xl mb-8 sm:mb-10" style={{ fontStyle: "italic" }}>
              why ugc?
            </h2>
            <div className="h-10 sm:h-14" />
            <div className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-center max-w-[80%] sm:max-w-[85%] mx-auto flex flex-col gap-3">
              <p>User-generated content is trusted by more people - <strong>70% of online users trust</strong> this type of content</p>
              <p>UGC content gives a sense of <strong>authenticity</strong></p>
              <p>UGC is a great way to <strong>boost sales</strong> and <strong>increase engagement</strong></p>
              <p>UGC <strong>increases conversions</strong> and <strong>influences</strong> purchasing decisions</p>
            </div>
          </div>
        </div>

      </div>

      <div className="h-30 sm:h-32 md:h-34" />
    </>
  )
}

export default Why