import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Content", href: "#content" },
    { label: "Services", href: "#services" },
  ];

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMenu();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {/* ✅ Navbar - Fixed rahega har screen par */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/95 backdrop-blur-md border-b border-ink/10">
        <div 
          className="flex items-center justify-between h-16 md:h-20"
          style={{
            paddingLeft: "clamp(1rem, 5vw, 4rem)",
            paddingRight: "clamp(1rem, 5vw, 4rem)",
            maxWidth: "1400px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {/* Logo */}
          <a href="#home" className="font-alex-brush text-ink text-2xl md:text-3xl leading-none shrink-0">
            Lauren Gandolfo
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-ink-soft text-xs tracking-[0.2em] uppercase hover:text-ink transition-colors duration-300 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-rose group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-6 py-2 rounded-full bg-ink text-cream font-sans text-xs tracking-widest uppercase hover:bg-ink/80 transition-all duration-300 shrink-0"
          >
            Let's Talk
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col justify-center gap-[5px] p-2 w-9 h-9 shrink-0"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-[2px] bg-ink transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-ink transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[2px] bg-ink transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* ✅ Mobile Menu - Fixed with proper positioning */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-bg/98 backdrop-blur-md" 
          onClick={closeMenu} 
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />
        
        {/* Menu Content */}
        <div
          className={`relative z-10 flex flex-col items-center justify-start h-full px-8 transition-all duration-500 ${
            menuOpen ? "translate-y-0" : "-translate-y-8"
          }`}
          style={{
            paddingTop: "clamp(5rem, 15vh, 8rem)",
            position: "relative",
            height: "100vh",
            overflowY: "auto",
          }}
        >
          <a
            href="#home"
            onClick={closeMenu}
            className="font-alex-brush text-ink text-5xl leading-none mb-4"
          >
            Lauren Gandolfo
          </a>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-[1px] bg-ink-soft/30" />
            <div className="w-1.5 h-1.5 rounded-full bg-rose/60" />
            <div className="w-12 h-[1px] bg-ink-soft/30" />
          </div>

          <div className="flex flex-col items-center gap-6 w-full max-w-xs">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="font-sans text-ink text-lg tracking-[0.2em] uppercase hover:text-rose transition-colors duration-300 text-center w-full py-2 border-b border-ink/5"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-8 px-10 py-3 rounded-full bg-ink text-cream font-sans text-sm tracking-widest uppercase hover:bg-ink/80 transition-all duration-300"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;