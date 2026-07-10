import React, { useState } from "react";
import { NavLink, useNavigate, Outlet } from "react-router-dom";
import {
  FaGauge,
  FaUser,
  FaAddressCard,
  FaBriefcase,
  FaQuoteLeft,
  FaImages,
  FaVideo,
  FaEnvelope,
  FaRightFromBracket,
  FaBars,
  FaXmark,
} from "react-icons/fa6";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: FaGauge },
  { to: "/admin/hero", label: "Hero", icon: FaUser },
  { to: "/admin/about", label: "About", icon: FaAddressCard },
  { to: "/admin/services", label: "Services", icon: FaBriefcase },
  { to: "/admin/testimonials", label: "Testimonials", icon: FaQuoteLeft },
  { to: "/admin/content-images", label: "Content Images", icon: FaImages },
  { to: "/admin/videos", label: "Videos", icon: FaVideo },
  { to: "/admin/messages", label: "Messages", icon: FaEnvelope },
];

const AdminLayout = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-11 h-11 rounded-xl bg-gray-900 flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-base">L</span>
        </div>
        <div>
          <h2 className="font-bold text-base text-gray-900 leading-tight">Admin Panel</h2>
          <p className="text-xs text-gray-400 leading-tight mt-0.5">Portfolio CMS</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1.5 flex-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              {link.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="pt-4 mt-4 border-t border-gray-100">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3.5 px-4 py-3 rounded-xl text-[15px] font-medium text-red-500 hover:bg-red-50 transition-colors duration-200 text-left w-full"
        >
          <FaRightFromBracket className="w-[18px] h-[18px]" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-[#f5f0eb]">
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-5 z-40 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <span className="font-bold text-base text-gray-900">Admin Panel</span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 -mr-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <FaBars className="w-6 h-6" />
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-72 bg-white border-r border-gray-100 flex-col p-6 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/40 animate-[fadeIn_0.2s_ease-out]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 bg-white p-6 flex flex-col h-full animate-[slideIn_0.25s_ease-out] shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="self-end p-2 mb-3 text-gray-500 hover:text-gray-900 transition-colors"
            >
              <FaXmark className="w-6 h-6" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Content */}
      <main className="flex-1 p-6 sm:p-8 md:p-10 pt-24 md:pt-10 overflow-y-auto min-h-screen">
        <Outlet />
      </main>

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;