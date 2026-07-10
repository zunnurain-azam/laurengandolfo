import { Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Beauty from './components/Beauty'
import Travel from './components/Travel'
import About from './components/About'
import Content from './components/Content'
import Why from './components/Why'
import Services from './components/Services'
import Contact from './components/Contact'

import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import AdminDashboard from './admin/AdminDashboard'
import ProtectedRoute from './admin/ProtectedRoute'
import ManageHero from './admin/ManageHero'
import ManageAbout from './admin/ManageAbout'
import ManageServices from './admin/ManageServices'
import ManageTestimonials from './admin/ManageTestimonials'
import ManageContentImages from './admin/ManageContentImages'
import ManageVideos from './admin/ManageVideos'
import ManageMessages from './admin/ManageMessages'

function PublicSite() {
  return (
    <>
      <Navbar />
      <section id="home"><Hero /></section>
      <section id="beauty"><Beauty /></section>
      <section id="travel"><Travel /></section>
      <section id="about"><About /></section>
      <section id="content"><Content /></section>
      <section id="why"><Why /></section>
      <section id="services"><Services /></section>
      <section id="contact"><Contact /></section>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route path="/" element={<PublicSite />} />

      {/* Admin login (public) */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected admin panel */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="hero" element={<ManageHero />} />
        <Route path="about" element={<ManageAbout />} />
        <Route path="services" element={<ManageServices />} />
        <Route path="testimonials" element={<ManageTestimonials />} />
        <Route path="content-images" element={<ManageContentImages />} />
        <Route path="videos" element={<ManageVideos />} />
        <Route path="messages" element={<ManageMessages />} />
      </Route>
    </Routes>
  )
}
