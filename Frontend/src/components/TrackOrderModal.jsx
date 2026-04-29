import { useState } from 'react'

const MOCK_ORDERS = {
  '#1042': { status: 'Preparing', date: '2026-04-29' },
  '#1041': { status: 'Out for Delivery', date: '2026-04-29' },
  '#1040': { status: 'Completed', date: '2026-04-29' },
}

const STEPS = ['Order Accepted', 'Preparing', 'Out for Delivery', 'Completed']

export default function TrackOrderModal({ isOpen, onClose }) {
  const [orderId, setOrderId] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  if (!isOpen) return null

  const handleTrack = (e) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    
    // Simulate API delay
    setTimeout(() => {
      const fullId = orderId.startsWith('#') ? orderId : `#${orderId}`
      const order = MOCK_ORDERS[fullId]
      if (order && order.date === date) {
        setResult(order.status)
      } else {
        setResult('NOT_FOUND')
      }
      setLoading(false)
    }, 800)
  }

  const getStepIndex = (status) => STEPS.indexOf(status)

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-md animate-fade-in" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-scale-in">
        {/* Header decoration */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-brand-accent to-red-600 opacity-5 -z-10" />
        
        <div className="p-8 sm:p-10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black text-brand-dark leading-tight">Track Your<br/><span className="text-brand-accent">Cravings</span></h2>
              <p className="text-brand-dark/50 text-sm mt-2">Enter your details to see where your food is.</p>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-cream-dark/50 flex items-center justify-center text-brand-dark/40 hover:bg-brand-accent hover:text-white transition-all"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleTrack} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Order ID</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-brand-accent">#</span>
                  <input 
                    type="text" 
                    placeholder="1042"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value.replace('#', ''))}
                    className="w-full pl-10 pr-5 py-4 bg-cream/50 border-2 border-transparent focus:border-brand-accent focus:bg-white rounded-2xl text-sm font-bold transition-all outline-none"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Date</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-5 py-4 bg-cream/50 border-2 border-transparent focus:border-brand-accent focus:bg-white rounded-2xl text-sm font-bold transition-all outline-none"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-brand-accent hover:bg-red-600 text-white font-black rounded-2xl shadow-lg shadow-brand-accent/20 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>🔍 Track Order</>
              )}
            </button>
          </form>

          {/* Results Section */}
          <div className="mt-10 transition-all">
            {result === 'NOT_FOUND' && (
              <div className="p-6 bg-red-50 rounded-3xl border-2 border-red-100 animate-shake">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">😕</div>
                  <div>
                    <h4 className="font-bold text-red-900 text-sm">Order Not Found</h4>
                    <p className="text-red-700/70 text-xs">Double check your ID or date.</p>
                  </div>
                </div>
              </div>
            )}

            {result && result !== 'NOT_FOUND' && (
              <div className="animate-fade-in-up px-2">
                <div className="flex items-center justify-between mb-8">
                  <h4 className="font-black text-brand-dark uppercase tracking-widest text-xs">Live Progress</h4>
                  <span className="px-3 py-1 bg-brand-accent/10 text-brand-accent text-[10px] font-black rounded-full uppercase">
                    {result}
                  </span>
                </div>

                <div className="relative pl-4">
                  {/* Vertical Line */}
                  <div className="absolute left-[1.35rem] top-0 bottom-0 w-0.5 bg-cream-dark" />
                  
                  <div className="space-y-8">
                    {STEPS.map((step, idx) => {
                      const isActive = idx <= getStepIndex(result)
                      const isCurrent = step === result
                      
                      return (
                        <div key={step} className="relative pl-12 flex items-center group min-h-[2.5rem]">
                          {/* Dot */}
                          <div className={`
                            absolute left-0 w-9 h-9 rounded-full border-4 flex items-center justify-center transition-all duration-500
                            ${isActive ? 'bg-brand-accent border-brand-accent/20 scale-110 shadow-lg shadow-brand-accent/30' : 'bg-white border-cream-dark scale-90'}
                          `}>
                            {isActive && <span className="text-white text-[10px]">✓</span>}
                          </div>
                          
                          <div className="flex flex-col">
                            <span className={`
                              text-sm font-bold transition-colors
                              ${isActive ? 'text-brand-dark' : 'text-brand-dark/20'}
                              ${isCurrent ? 'text-brand-accent scale-105 origin-left' : ''}
                            `}>
                              {step}
                            </span>
                            {isCurrent && (
                              <span className="text-[10px] text-brand-accent/60 font-medium animate-pulse">
                                Current Status
                              </span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Footer info */}
        <div className="bg-cream p-6 flex justify-center border-t border-cream-dark">
          <p className="text-[10px] text-brand-dark/30 font-bold uppercase tracking-widest text-center">
            Need help? Contact <span className="text-brand-accent">Support</span>
          </p>
        </div>
      </div>
    </div>
  )
}
