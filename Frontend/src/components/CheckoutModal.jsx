import { useState } from 'react'
import { useCart } from '../context/CartContext'

const STEPS = ['Payment', 'Delivery', 'Summary']
const PAYMENT_METHODS = [
  { id: 'card', label: 'Card', icon: '💳' },
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'cash', label: 'Cash', icon: '💵' },
]
const HOSTELS = ['Hostel Block A', 'Hostel Block B', 'Hostel Block C', 'Hostel Block D', 'PG (Off Campus)']

export default function CheckoutModal({ onClose, onSuccess }) {
  const { items, subtotal, discount, delivery, tax, total, clearCart, incrementOrderCount } = useCart()
  const [step, setStep] = useState(0)
  const [payment, setPayment] = useState('card')
  const [cardNo, setCardNo] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [hostel, setHostel] = useState(HOSTELS[2])
  const [room, setRoom] = useState('')
  const [instructions, setInstructions] = useState('')
  const [success, setSuccess] = useState(false)

  const placeOrder = () => {
    incrementOrderCount()
    setSuccess(true)
    setTimeout(() => {
      clearCart()
      onSuccess()
    }, 3000)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-3xl shadow-modal w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        {success ? (
          /* Success screen */
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="text-7xl mb-4 animate-bounce">🎉</div>
            <h2 className="text-2xl font-black text-brand-dark mb-2">Order Placed!</h2>
            <p className="text-brand-dark/60 text-sm mb-4">
              Your food is being prepared. Estimated delivery: <span className="font-bold text-brand-accent">28–35 mins</span>
            </p>
            <div className="bg-brand-green/10 border border-brand-green/30 rounded-2xl px-6 py-3 mb-6">
              <p className="text-brand-green font-bold">Total Paid: ₹{total}</p>
            </div>
            <p className="text-brand-dark/40 text-xs">Returning to home page…</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-xl font-black text-brand-dark">Complete Your Order</h2>
              <button onClick={onClose} className="text-brand-dark/40 hover:text-brand-dark text-2xl leading-none transition-colors">✕</button>
            </div>

            {/* Step progress */}
            <div className="flex items-center gap-0 px-6 pt-5 pb-2">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center flex-1">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
                    i <= step ? 'bg-brand-accent text-white' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <div className={`text-xs font-medium ml-1.5 ${i <= step ? 'text-brand-accent' : 'text-gray-400'}`}>{s}</div>
                  {i < STEPS.length - 1 && (
                    <div className={`h-0.5 flex-1 mx-3 rounded ${i < step ? 'bg-brand-accent' : 'bg-gray-100'}`} />
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 py-5 space-y-5">
              {/* Step 0: Payment */}
              {step === 0 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-bold text-brand-dark">Payment Method</h3>
                  <div className="flex gap-3">
                    {PAYMENT_METHODS.map(m => (
                      <button
                        key={m.id}
                        onClick={() => setPayment(m.id)}
                        className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 font-semibold text-sm transition-all ${
                          payment === m.id
                            ? 'border-brand-accent bg-brand-accent/5 text-brand-accent'
                            : 'border-gray-200 text-brand-dark/60 hover:border-brand-accent/40'
                        }`}
                      >
                        <span className="text-xl">{m.icon}</span>
                        <span>{m.label}</span>
                      </button>
                    ))}
                  </div>

                  {payment === 'card' && (
                    <div className="space-y-3 animate-fade-in">
                      <input
                        value={cardNo}
                        onChange={e => setCardNo(e.target.value.replace(/\D/g,'').slice(0,16))}
                        placeholder="Card number"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          value={expiry}
                          onChange={e => setExpiry(e.target.value)}
                          placeholder="MM / YY"
                          className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                        />
                        <input
                          value={cvv}
                          onChange={e => setCvv(e.target.value.slice(0,3))}
                          placeholder="CVV"
                          type="password"
                          className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  {payment === 'upi' && (
                    <input
                      placeholder="yourname@upi"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors animate-fade-in"
                    />
                  )}

                  {payment === 'cash' && (
                    <div className="bg-brand-amber/10 border border-brand-amber/30 rounded-xl px-4 py-3 text-sm text-brand-dark/70 animate-fade-in">
                      💵 Pay with cash on delivery. Please keep change ready.
                    </div>
                  )}
                </div>
              )}

              {/* Step 1: Delivery Details */}
              {step === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-bold text-brand-dark">Delivery Details</h3>
                  <div>
                    <label className="text-xs font-semibold text-brand-dark/50 uppercase tracking-wide mb-1.5 block">Hostel / Block</label>
                    <select
                      value={hostel}
                      onChange={e => setHostel(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent bg-white transition-colors"
                    >
                      {HOSTELS.map(h => <option key={h}>{h}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-dark/50 uppercase tracking-wide mb-1.5 block">🏠 Room Number</label>
                    <input
                      value={room}
                      onChange={e => setRoom(e.target.value)}
                      placeholder="e.g. Room 204"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-brand-dark/50 uppercase tracking-wide mb-1.5 block">Special Instructions (optional)</label>
                    <textarea
                      value={instructions}
                      onChange={e => setInstructions(e.target.value)}
                      placeholder="Leave at the door, ring bell twice…"
                      rows={2}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-accent transition-colors resize-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 bg-brand-accent/5 border border-brand-accent/20 rounded-xl px-4 py-3">
                    <span>🕐</span>
                    <span className="text-sm text-brand-dark font-medium">Estimated delivery: <span className="font-bold text-brand-accent">28–35 mins</span></span>
                  </div>
                </div>
              )}

              {/* Step 2: Summary */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <h3 className="font-bold text-brand-dark">Order Summary</h3>
                  <div className="space-y-2">
                    {items.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <span className="text-brand-dark/70">{item.emoji} {item.name} × {item.qty}</span>
                        <span className="font-semibold text-brand-dark">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 pt-3 space-y-1.5 text-sm">
                    <div className="flex justify-between text-brand-dark/60"><span>Subtotal</span><span>₹{subtotal}</span></div>
                    {discount > 0 && <div className="flex justify-between text-brand-green"><span>Discount</span><span>−₹{discount}</span></div>}
                    <div className="flex justify-between text-brand-dark/60"><span>Delivery</span><span>₹{delivery}</span></div>
                    <div className="flex justify-between text-brand-dark/60"><span>Taxes</span><span>₹{tax}</span></div>
                    <div className="flex justify-between font-black text-brand-dark text-base pt-2 border-t border-gray-100">
                      <span>Total</span><span className="text-brand-accent">₹{total}</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl px-4 py-3 text-xs text-brand-dark/50 space-y-1">
                    <p>📍 {hostel}{room ? `, ${room}` : ''}</p>
                    <p>💳 {PAYMENT_METHODS.find(m => m.id === payment)?.label} payment</p>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex gap-3 pt-2">
                {step > 0 && (
                  <button
                    onClick={() => setStep(s => s - 1)}
                    className="flex-1 border-2 border-gray-200 text-brand-dark font-semibold py-3 rounded-2xl hover:border-brand-accent hover:text-brand-accent transition-all"
                  >
                    ← Back
                  </button>
                )}
                {step < 2 ? (
                  <button
                    onClick={() => setStep(s => s + 1)}
                    className="flex-1 bg-brand-accent text-white font-bold py-3 rounded-2xl hover:bg-red-600 active:scale-[0.98] transition-all"
                  >
                    Continue →
                  </button>
                ) : (
                  <button
                    onClick={placeOrder}
                    className="flex-1 bg-brand-accent text-white font-bold py-3.5 rounded-2xl hover:bg-red-600 active:scale-[0.98] transition-all text-base"
                  >
                    Place Order 🎉
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
