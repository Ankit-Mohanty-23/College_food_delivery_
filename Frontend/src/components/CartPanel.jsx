import { useState } from 'react'
import { useCart } from '../context/CartContext'
import CheckoutModal from './CheckoutModal'

export default function CartPanel() {
  const {
    items, addItem, removeItem, deleteItem,
    isOpen, setIsOpen,
    subtotal, discount, delivery, tax, total,
    promoApplied, applyPromo, totalItems
  } = useCart()

  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')
  const [showCheckout, setShowCheckout] = useState(false)

  const handlePromo = () => {
    const success = applyPromo(promoInput)
    setPromoError(success ? '' : 'Invalid promo code. Try STUDENT20 😉')
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        onClick={() => setIsOpen(false)}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-[400px] bg-brand-dark z-50 flex flex-col animate-slide-in shadow-modal overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div>
            <h2 className="text-white text-xl font-black">Your Cart 🛒</h2>
            <p className="text-white/50 text-xs mt-0.5">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/60 hover:text-white text-2xl leading-none transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
              <span className="text-6xl">🛒</span>
              <p className="text-white/60 font-medium">Your cart is empty</p>
              <button
                onClick={() => setIsOpen(false)}
                className="btn-primary text-sm py-2"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex items-center gap-3 bg-white/5 rounded-2xl p-3">
                <span className="text-3xl">{item.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{item.name}</p>
                  <p className="text-brand-amber font-bold text-sm">₹{item.price * item.qty}</p>
                </div>
                {/* Qty controls */}
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-2 py-1">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="w-6 h-6 rounded-full bg-white/20 text-white font-bold hover:bg-brand-accent transition-colors text-sm flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="text-white font-bold text-sm min-w-[16px] text-center">{item.qty}</span>
                  <button
                    onClick={() => addItem(item)}
                    className="w-6 h-6 rounded-full bg-white/20 text-white font-bold hover:bg-brand-accent transition-colors text-sm flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <button onClick={() => deleteItem(item.id)} className="text-white/30 hover:text-red-400 transition-colors ml-1">🗑</button>
              </div>
            ))
          )}
        </div>

        {/* Bottom section */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-white/10 space-y-4">
            {/* Promo code */}
            {!promoApplied ? (
              <div>
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={e => { setPromoInput(e.target.value); setPromoError('') }}
                    placeholder="Promo code (STUDENT20)"
                    className="flex-1 bg-white/10 text-white placeholder-white/30 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:bg-white/15 transition-colors"
                    onKeyDown={e => e.key === 'Enter' && handlePromo()}
                  />
                  <button
                    onClick={handlePromo}
                    className="bg-brand-accent text-white font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-red-600 transition-colors active:scale-95"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-400 text-xs mt-1">{promoError}</p>}
              </div>
            ) : (
              <div className="flex items-center gap-2 bg-brand-green/20 border border-brand-green/40 rounded-xl px-4 py-2.5">
                <span className="text-brand-green">✓</span>
                <span className="text-brand-green text-sm font-semibold">STUDENT20 applied — ₹{discount} off!</span>
              </div>
            )}

            {/* Order summary */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-brand-green">
                  <span>Discount</span><span>−₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-white/60">
                <span>Delivery</span><span>₹{delivery}</span>
              </div>
              <div className="flex justify-between text-white/60">
                <span>Taxes & fees</span><span>₹{tax}</span>
              </div>
              <div className="flex justify-between text-white font-black text-base pt-2 border-t border-white/10">
                <span>Total</span>
                <span className="text-brand-accent text-lg">₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => setShowCheckout(true)}
              className="w-full bg-brand-accent text-white font-bold py-3.5 rounded-2xl hover:bg-red-600 active:scale-[0.98] transition-all text-base"
            >
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>

      {showCheckout && (
        <CheckoutModal onClose={() => setShowCheckout(false)} onSuccess={() => { setShowCheckout(false); setIsOpen(false) }} />
      )}
    </>
  )
}
