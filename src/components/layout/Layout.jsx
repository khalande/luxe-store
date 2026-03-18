import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-ink-50">
      <Navbar />
      <main className="flex-1 pt-[88px]"><Outlet /></main>
      <Footer />
    </div>
  )
}
