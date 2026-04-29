import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ADMIN_USER = 'LetsChill'
const ADMIN_PASS = 'password'

export default function AdminLoginModal({ isOpen, onClose }) {
  const [userId, setUserId] = useState(ADMIN_USER)
  const [pass, setPass] = useState(ADMIN_PASS)
  const [showPass, setShowPass] = useState(false)
  const [loginErr, setLoginErr] = useState('')
  const [shake, setShake] = useState(false)
  const navigate = useNavigate()

  if (!isOpen) return null

  const handleLogin = (e) => {
    e.preventDefault()
    if (userId === ADMIN_USER && pass === ADMIN_PASS) {
      localStorage.setItem('admin_authed', 'true')
      onClose()
      navigate('/admin')
    } else {
      setLoginErr('Invalid credentials. Please try again.')
      setShake(true)
      setTimeout(() => setShake(false), 600)
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div
        className={`relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-scale-in ${shake ? 'animate-shake' : ''}`}
      >
        <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg,#E84B2C,#f97316,#E84B2C)' }} />
        <div className="px-8 py-10">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-4xl mb-4 shadow-sm">
              🔐
            </div>
            <h2 className="text-2xl font-black text-brand-dark">Admin Access</h2>
            <p className="text-brand-dark/50 text-sm mt-1">Please sign in to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-brand-dark/60 uppercase tracking-wider mb-1.5">User ID</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-dark/30 text-lg">👤</span>
                <input
                  type="text"
                  value={userId}
                  onChange={e => { setUserId(e.target.value); setLoginErr('') }}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-dark/60 uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-dark/30 text-lg">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={pass}
                  onChange={e => { setPass(e.target.value); setLoginErr('') }}
                  className="w-full pl-10 pr-12 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-accent transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-dark/30 hover:text-brand-dark/60 transition-colors"
                >
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {loginErr && <p className="text-red-500 text-xs font-semibold flex items-center gap-1.5"><span>⚠️</span> {loginErr}</p>}

            <button
              type="submit"
              className="w-full bg-brand-accent text-white font-bold py-3.5 rounded-xl hover:bg-red-600 transition-all shadow-md active:scale-95"
            >
              Sign In →
            </button>
          </form>

          <button onClick={onClose} className="mt-6 w-full text-center text-xs text-brand-dark/40 hover:text-brand-dark/70">
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
