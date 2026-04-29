import { createContext, useContext, useState, useCallback } from 'react'

const ORDER_COUNT_KEY = 'campusbites_order_count'
const BASE_COUNT = 2400

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoCode, setPromoCode] = useState('')
  const [orderCount, setOrderCount] = useState(() => {
    const stored = localStorage.getItem(ORDER_COUNT_KEY)
    return stored ? parseInt(stored, 10) : BASE_COUNT
  })

  const incrementOrderCount = useCallback(() => {
    setOrderCount(prev => {
      const next = prev + 1
      localStorage.setItem(ORDER_COUNT_KEY, String(next))
      return next
    })
  }, [])

  const addItem = useCallback((item) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === item.id)
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === id)
      if (existing && existing.qty > 1) {
        return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i)
      }
      return prev.filter(i => i.id !== id)
    })
  }, [])

  const deleteItem = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setPromoApplied(false)
    setPromoCode('')
  }, [])

  const isInCart = useCallback((id) => items.some(i => i.id === id), [items])

  const getQty = useCallback((id) => {
    const item = items.find(i => i.id === id)
    return item ? item.qty : 0
  }, [items])

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const discount = promoApplied ? Math.floor(subtotal * 0.2) : 0
  const delivery = subtotal > 0 ? 25 : 0
  const tax = Math.floor((subtotal - discount) * 0.05)
  const total = subtotal - discount + delivery + tax
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)

  const applyPromo = (code) => {
    if (code.trim().toUpperCase() === 'STUDENT20') {
      setPromoApplied(true)
      setPromoCode(code)
      return true
    }
    return false
  }

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      deleteItem,
      clearCart,
      isInCart,
      getQty,
      isOpen,
      setIsOpen,
      subtotal,
      discount,
      delivery,
      tax,
      total,
      totalItems,
      promoApplied,
      promoCode,
      applyPromo,
      orderCount,
      incrementOrderCount,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
