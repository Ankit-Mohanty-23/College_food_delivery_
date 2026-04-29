import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import AdminLoginModal from './AdminLoginModal'
import TrackOrderModal from './TrackOrderModal'

export default function Navbar() {
  const { setIsOpen, totalItems } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showTrack, setShowTrack] = useState(false)
  const navigate = useNavigate()

  const scrollTo = (id) => {
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-cream-dark shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl">🍔</span>
              <span className="text-xl font-black text-brand-dark tracking-tight">
                Campus<span className="text-brand-accent">Bites</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-sm font-medium text-brand-dark/70 hover:text-brand-accent transition-colors">Home</button>
              <button onClick={() => scrollTo('menu')} className="text-sm font-medium text-brand-dark/70 hover:text-brand-accent transition-colors">Menu</button>
              <button onClick={() => setShowTrack(true)} className="text-sm font-medium text-brand-dark/70 hover:text-brand-accent transition-colors">Track Order</button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLogin(true)}
                className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-xl text-brand-dark/20 hover:text-brand-dark/60 hover:bg-cream-dark transition-all"
                title="Admin"
                aria-label="Admin portal"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
              <button
                onClick={() => setIsOpen(true)}
                className="relative flex items-center gap-2 bg-brand-accent text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-red-600 transition-all active:scale-95"
              >
                <span>🛒</span>
                <span className="hidden sm:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-brand-amber text-brand-dark text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-cream-dark transition-colors"
              >
                <div className="w-5 h-0.5 bg-brand-dark mb-1"></div>
                <div className="w-5 h-0.5 bg-brand-dark mb-1"></div>
                <div className="w-5 h-0.5 bg-brand-dark"></div>
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {mobileOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-2 animate-fade-in">
              <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileOpen(false) }} className="text-left py-2 px-3 rounded-lg hover:bg-cream-dark text-sm font-medium">Home</button>
              <button onClick={() => scrollTo('menu')} className="text-left py-2 px-3 rounded-lg hover:bg-cream-dark text-sm font-medium">Menu</button>
              <button onClick={() => { setShowTrack(true); setMobileOpen(false) }} className="text-left py-2 px-3 rounded-lg hover:bg-cream-dark text-sm font-medium">Track Order</button>
              <button onClick={() => { setShowLogin(true); setMobileOpen(false) }} className="text-left py-2 px-3 rounded-lg text-xs text-brand-dark/30 hover:text-brand-dark/50 transition-colors">settings</button>
            </div>
          )}
        </div>
      </nav>

      <AdminLoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <TrackOrderModal isOpen={showTrack} onClose={() => setShowTrack(false)} />
    </>
  )
}
