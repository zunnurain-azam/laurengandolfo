import React, { useEffect, useRef, useState } from "react";
import api, { getFileUrl } from "../api/api";

function PhoneMockup({ videoSrc, type, poster }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div className="relative w-full max-w-[160px] sm:max-w-[160px] lg:max-w-[140px] mx-auto">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[35%] h-3 rounded-full bg-[#1a1a1a] z-20">
        <div className="absolute right-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#2a2a2a]" />
      </div>

      <div
        className="w-full bg-[#111] border-2 border-[#333] overflow-hidden relative"
        style={{
          aspectRatio: "9/19.5",
          borderRadius: "clamp(18px, 2.5vw, 26px)",
          boxShadow: "0 8px 32px rgba(0,0,0,.4), inset 0 0 0 1px rgba(255,255,255,.05)",
        }}
      >
        {type === "image" ? (
          <img src={videoSrc} alt="Content" className="w-full h-full object-cover" />
        ) : videoSrc ? (
          <video ref={videoRef} src={videoSrc} poster={poster} className="w-full h-full object-cover" loop playsInline />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-white/30">
            <span className="text-3xl">🤳</span>
            <p className="text-[8px] mt-1">Video</p>
          </div>
        )}

        {type !== "image" && (
          <button onClick={togglePlay} className="absolute inset-0 flex items-center justify-center group">
            <div className={`w-12 h-12 rounded-full bg-black/50 flex items-center justify-center transition-opacity duration-200 ${playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
              {playing ? (
                <div className="flex gap-1">
                  <div className="w-1.5 h-5 bg-white rounded-sm" />
                  <div className="w-1.5 h-5 bg-white rounded-sm" />
                </div>
              ) : (
                <div className="w-0 h-0 ml-1 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent" />
              )}
            </div>
          </button>
        )}
      </div>

      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex gap-1">
        <div className="w-0.5 h-0.5 rounded-full bg-[#222]" />
        <div className="w-2.5 h-0.5 rounded-full bg-[#222]" />
        <div className="w-0.5 h-0.5 rounded-full bg-[#222]" />
      </div>

      <div className="absolute -left-0.5 top-[25%] w-0.5 h-4 rounded-l-full bg-[#222]" />
      <div className="absolute -left-0.5 top-[35%] w-0.5 h-6 rounded-l-full bg-[#222]" />
      <div className="absolute -left-0.5 top-[48%] w-0.5 h-6 rounded-l-full bg-[#222]" />
      <div className="absolute -right-0.5 top-[25%] w-0.5 h-4 rounded-r-full bg-[#222]" />
      <div className="absolute -right-0.5 top-[42%] w-0.5 h-12 rounded-r-full bg-[#222]" />
    </div>
  );
}

const Travel = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    api.get("/videos", { params: { category: "travel" } }).then((res) => setVideos(res.data)).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <h1 className="font-alex-brush text-ink-soft text-[clamp(3rem,10vw,8rem)] leading-[1]">
        Travel & Places
      </h1>

      <h2 className="font-sans font-bold tracking-[0.3em] uppercase text-ink text-sm sm:text-base md:text-lg -mt-4 sm:-mt-6 md:-mt-8">
        Video Examples
      </h2>

      <div className="h-10 sm:h-14 md:h-16" />

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-14 mx-auto px-4 sm:px-6 max-w-5xl">
        {videos.map((video) => (
          <div
            key={video._id}
            className="flex flex-col items-center gap-3 w-[140px] sm:w-[160px] lg:w-[140px]"
          >
            <PhoneMockup videoSrc={getFileUrl(video.src)} type={video.type} poster={getFileUrl(video.poster)} />
            <p className="font-sans font-medium text-ink text-xs sm:text-sm tracking-wide text-center uppercase">
              {video.title}
            </p>
          </div>
        ))}
      </div>

      <div className="h-30 sm:h-32 md:h-34" />
    </div>
  );
};

export default Travel;
