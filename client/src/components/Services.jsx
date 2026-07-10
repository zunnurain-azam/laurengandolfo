import React, { useEffect, useState } from 'react';
import api from '../api/api';

const Services = () => {
  const [hoveredCol, setHoveredCol] = useState(null);
  const [servicesData, setServicesData] = useState([]);

  useEffect(() => {
    api.get('/services').then((res) => setServicesData(res.data)).catch(() => {});
  }, []);

  return (
    <section className="relative bg-bg flex flex-col items-center justify-center px-6 sm:px-10 md:px-16 py-16 sm:py-20 w-full overflow-hidden">

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-300/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-rose-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-300/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2000ms' }} />
      </div>

      {/* ====== HEADER SECTION ====== */}
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="font-alex-brush text-ink text-[clamp(2rem,6vw,6rem)] leading-none text-center">
          MY <span className="text-ink-soft">SERVICES</span>
        </h1>

        <div className="flex flex-col items-center gap-1">
          <p className="font-sans text-[#5c4d44] text-sm sm:text-lg tracking-wide text-center max-w-md">
            <span className="font-medium">7-10 day turnaround</span>
            <span className="mx-2 opacity-40">•</span><br />
            <span className="italic opacity-80">rates available upon request</span>
          </p>
        </div>
      </div>

      <div className="h-10 sm:h-14 md:h-16" />

      {/* ====== CARD GRID ====== */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-6xl mx-auto">
        {servicesData.map((service, index) => {
          const isHovered = hoveredCol === service._id;
          const isAlternate = index % 2 === 0;

          return (
            <div
              key={service._id}
              onMouseEnter={() => setHoveredCol(service._id)}
              onMouseLeave={() => setHoveredCol(null)}
              className={`group relative flex flex-col items-center justify-start p-6 rounded-2xl shadow-md transition-all duration-500 
                ${isAlternate
                  ? 'bg-[#ffeecf] hover:bg-[#f5e0c0]'
                  : 'bg-[#fcfbf9] hover:bg-[#f5f0eb]'
                }
                hover:shadow-xl hover:shadow-[#5c4d44]/10
                hover:scale-[1.02] hover:-translate-y-1
                min-h-[240px] max-h-[320px]`}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-amber-500/10 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <span className="absolute -top-2 -right-2 font-mono text-6xl font-black text-[#5c4d44]/5 select-none pointer-events-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="relative text-3xl mb-2 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-5deg]">
                {service.icon}
              </div>

              <h3 className="relative font-serif text-lg sm:text-xl font-bold tracking-wide mb-2 capitalize transition-colors duration-300 text-[#5c4d44] group-hover:text-[#4a3d35]">
                {service.title}
              </h3>

              <div className={`h-[2px] rounded-full bg-gradient-to-r from-[#5c4d44] to-[#7a6556] transition-all duration-500 ease-out ${isHovered ? 'w-12' : 'w-0'}`} />

              <p className="relative font-sans text-[11px] sm:text-xs leading-relaxed text-center px-2 mt-3 opacity-80 font-medium">
                {service.subtitle}
              </p>

              {service.items?.length > 0 && (
                <ul className="relative font-sans text-[10px] sm:text-[11px] space-y-1 mt-3 border-t border-[#5c4d44]/10 pt-3 w-full px-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-center capitalize flex items-center justify-center gap-1.5 transition-all duration-300 hover:pl-1">
                      <span className="opacity-80 group-hover:opacity-100 transition-opacity duration-300">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 pointer-events-none ${isHovered ? 'border-[#5c4d44]/20 opacity-100' : 'border-transparent opacity-0'}`} />
            </div>
          );
        })}
      </div>

      <div className="h-30 sm:h-32 md:h-34" />
    </section>
  );
};

export default Services;
