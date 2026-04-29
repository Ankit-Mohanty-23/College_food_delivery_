import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AdminPanel from './pages/AdminPanel'
import CartPanel from './components/CartPanel'

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-cream font-sans">
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>

            {/* Footer */}
            <footer className="bg-brand-dark text-white py-12 mt-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl">🍔</span>
                      <span className="text-lg font-black">Campus<span className="text-brand-accent">Bites</span></span>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">Hot meals to your hostel room. Fast, fresh, and student-friendly.</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-3 text-white/80">Quick Links</p>
                    <ul className="space-y-2 text-white/50 text-sm">
                      <li><a href="/#menu" className="hover:text-brand-accent transition-colors">Menu</a></li>
                      <li><a href="/#offers" className="hover:text-brand-accent transition-colors">Offers</a></li>
                      <li><a href="/admin" className="hover:text-white/40 transition-colors text-white/20 text-xs">settings</a></li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-3 text-white/80">Policies</p>
                    <ul className="space-y-2 text-white/50 text-sm">
                      <li><a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a></li>
                      <li><a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a></li>
                      <li><a href="#" className="hover:text-brand-accent transition-colors">Refund Policy</a></li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-3 text-white/80">Contact</p>
                    <ul className="space-y-2 text-white/50 text-sm">
                      <li>📧 hello@campusbites.in</li>
                      <li>📞 +91 98765 43210</li>
                      <li>🕐 Open 8AM – 2AM</li>
                    </ul>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-6 flex items-center justify-between flex-wrap gap-4">
                  <p className="text-white/40 text-xs">© 2026 Campus Bites. Made with ❤️ for hungry students.</p>
                  <p className="text-white/40 text-xs">Promo code: <span className="text-brand-amber font-bold">STUDENT20</span> for 20% off</p>
                </div>
              </div>
            </footer>
          </main>

          <CartPanel />
        </div>
      </Router>
    </CartProvider>
  )
}
