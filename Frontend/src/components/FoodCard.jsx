import { useCart } from '../context/CartContext'

export default function FoodCard({ item }) {
  const { addItem, removeItem, isInCart, getQty } = useCart()
  const inCart = isInCart(item.id)
  const qty = getQty(item.id)

  return (
    <div className="card flex flex-col overflow-hidden group hover:-translate-y-1 transition-all duration-300">
      {/* Image area */}
      <div className="relative bg-gradient-to-br from-cream-dark to-cream-darker h-40 flex items-center justify-center">
        <span className="text-6xl select-none">{item.emoji}</span>
        {/* Veg / Non-veg indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className={item.isVeg ? 'veg-dot' : 'nonveg-dot'}></span>
        </div>
        {/* Tag badge */}
        {item.tag && (
          <div className="absolute top-3 right-3 bg-brand-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            {item.tag}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-brand-dark text-base leading-tight mb-1">{item.name}</h3>
        <p className="text-brand-dark/50 text-xs mb-3 line-clamp-2 flex-1">{item.description}</p>

        {/* Meta row */}
        <div className="flex items-center gap-3 mb-3 text-xs text-brand-dark/60">
          <span>⭐ {item.rating}</span>
          <span>🕐 {item.time} min</span>
        </div>

        {/* Price + Cart button */}
        <div className="flex items-center justify-between">
          <span className="text-brand-accent font-black text-lg">₹{item.price}</span>

          {!inCart ? (
            <button
              onClick={() => addItem(item)}
              className="bg-white border-2 border-brand-accent text-brand-accent text-sm font-semibold px-4 py-1.5 rounded-full
                         hover:bg-brand-accent hover:text-white transition-all duration-200 active:scale-95"
            >
              + Add
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-brand-green rounded-full px-2 py-1">
              <button
                onClick={() => removeItem(item.id)}
                className="w-6 h-6 bg-white/20 text-white font-bold rounded-full hover:bg-white/40 transition-colors text-sm flex items-center justify-center"
              >
                −
              </button>
              <span className="text-white font-bold text-sm min-w-[16px] text-center">{qty}</span>
              <button
                onClick={() => addItem(item)}
                className="w-6 h-6 bg-white/20 text-white font-bold rounded-full hover:bg-white/40 transition-colors text-sm flex items-center justify-center"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
