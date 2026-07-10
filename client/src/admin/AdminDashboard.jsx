import React from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaAddressCard,
  FaBriefcase,
  FaQuoteLeft,
  FaImages,
  FaVideo,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa6";

const cards = [
  { to: "/admin/hero", label: "Hero Section", desc: "Name & profile photo", icon: FaUser, color: "bg-indigo-50 text-indigo-600", ring: "group-hover:ring-indigo-100" },
  { to: "/admin/about", label: "About", desc: "Bio text, location, socials", icon: FaAddressCard, color: "bg-emerald-50 text-emerald-600", ring: "group-hover:ring-emerald-100" },
  { to: "/admin/services", label: "Services", desc: "Manage service cards", icon: FaBriefcase, color: "bg-amber-50 text-amber-600", ring: "group-hover:ring-amber-100" },
  { to: "/admin/testimonials", label: "Testimonials", desc: "Client reviews", icon: FaQuoteLeft, color: "bg-rose-50 text-rose-600", ring: "group-hover:ring-rose-100" },
  { to: "/admin/content-images", label: "Content Images", desc: "Gallery photos", icon: FaImages, color: "bg-sky-50 text-sky-600", ring: "group-hover:ring-sky-100" },
  { to: "/admin/videos", label: "Videos", desc: "Beauty & Travel videos", icon: FaVideo, color: "bg-purple-50 text-purple-600", ring: "group-hover:ring-purple-100" },
  { to: "/admin/messages", label: "Messages", desc: "Contact form submissions", icon: FaEnvelope, color: "bg-orange-50 text-orange-600", ring: "group-hover:ring-orange-100" },
];

const AdminDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto px-1">
      {/* Header */}
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Welcome back 👋
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-2">
            Manage your portfolio content — everything updates live on your site.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-gray-400 bg-gray-50 border border-gray-100 rounded-full px-4 py-2 w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Site is live
        </div>
      </div>

      {/* Quick stats strip (optional but fills empty space nicely) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Sections", value: cards.length },
          { label: "Status", value: "Live" },
          { label: "Last update", value: "Today" },
          { label: "Messages", value: "New" },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white border border-gray-100 rounded-2xl px-5 py-4 shadow-sm"
          >
            <p className="text-xs text-gray-400 font-medium">{s.label}</p>
            <p className="text-lg font-semibold text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Section title */}
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        Manage content
      </h2>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.to}
              to={c.to}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-gray-200 transition-all duration-300 flex flex-col"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ring-4 ring-transparent transition-all duration-300 ${c.color} ${c.ring}`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <h3 className="font-semibold text-lg text-gray-900">{c.label}</h3>
              <p className="text-gray-500 text-sm mt-1.5 leading-relaxed flex-1">
                {c.desc}
              </p>

              <div className="flex items-center gap-1.5 mt-6 pt-4 border-t border-gray-50 text-xs font-medium text-gray-400 group-hover:text-gray-900 transition-colors duration-300">
                Manage
                <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;