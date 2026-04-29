import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const STATUS_ORDER = ['Pending', 'Confirmed', 'Preparing', 'Delivered']
const STATUS_CANCELLED = 'Cancelled'

const INITIAL_ORDERS = [
  { id: '#1042', student: 'Priya S.', hostel: 'Block A', room: '102', items: 'Biryani × 2', amount: 298, time: '2 min ago', status: 'Preparing' },
  { id: '#1041', student: 'Arjun K.', hostel: 'Block C', room: '204', items: 'Pizza, Coffee', amount: 238, time: '8 min ago', status: 'Dispatched' },
  { id: '#1040', student: 'Meera P.', hostel: 'Block B', room: '315', items: 'Hakka Noodles', amount: 89, time: '15 min ago', status: 'Delivered' },
  { id: '#1039', student: 'Rahul M.', hostel: 'Block D', room: '101', items: 'Wings × 2', amount: 278, time: '22 min ago', status: 'Preparing' },
  { id: '#1038', student: 'Sneha R.', hostel: 'Block A', room: '208', items: 'Brownie, Coffee', amount: 128, time: '30 min ago', status: 'Confirmed' },
  { id: '#1037', student: 'Vikram J.', hostel: 'Block C', room: '109', items: 'Veg Thali', amount: 119, time: '45 min ago', status: 'Delivered' },
]

const STATUS_STYLE = {
  Pending: 'status-pending',
  Confirmed: 'status-confirmed',
  Preparing: 'status-preparing',
  Dispatched: 'status-dispatched',
  Delivered: 'status-delivered',
  Cancelled: 'status-cancelled',
}

const NAV_ITEMS = [
  { icon: '📊', label: 'Dashboard' },
  { icon: '📦', label: 'Orders' },
  { icon: '🍽️', label: 'Menu Management' },
  { icon: '👥', label: 'Students' },
  { icon: '💰', label: 'Revenue' },
  { icon: '⚙️', label: 'Settings' },
]

const TABS = ['Ongoing', 'Pending', 'Completed', 'Cancelled']

const ADMIN_USER = 'LetsChill'
const ADMIN_PASS = 'password'

export default function AdminPanel({ liveOrders = [] }) {
  const navigate = useNavigate()
  // ── Auth state ──────────────────────────────────────────────
  const [authed, setAuthed] = useState(() => localStorage.getItem('admin_authed') === 'true')
  
  // Guard: Redirect if not authenticated
  useEffect(() => {
    if (!authed) {
      navigate('/')
    }
  }, [authed, navigate])

  // ── Dashboard state ──────────────────────────────────────────
  const [orders, setOrders] = useState(INITIAL_ORDERS)
  const [activeTab, setActiveTab] = useState('Ongoing')
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Merge in any new live orders from the cart
  useEffect(() => {
    if (liveOrders.length > 0) {
      setOrders(prev => {
        const ids = new Set(prev.map(o => o.id))
        const newOnes = liveOrders.filter(o => !ids.has(o.id))
        return [...newOnes, ...prev]
      })
    }
  }, [liveOrders])

  const handleLogout = () => {
    setAuthed(false)
    localStorage.removeItem('admin_authed')
    navigate('/')
  }

  if (!authed) return null // Prevent flash of content

  // ── Authenticated dashboard ────────────────────────────────

  const changeStatus = (id) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== id) return order
      const idx = STATUS_ORDER.indexOf(order.status)
      if (idx === -1 || idx === STATUS_ORDER.length - 1) return order
      return { ...order, status: STATUS_ORDER[idx + 1] }
    }))
  }

  const cancelOrder = (id) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: STATUS_CANCELLED } : o))
  }

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'Ongoing') return ['Confirmed', 'Preparing'].includes(o.status)
    if (activeTab === 'Pending') return o.status === 'Pending'
    if (activeTab === 'Completed') return o.status === 'Delivered'
    if (activeTab === 'Cancelled') return o.status === 'Cancelled'
    return true
  })

  const stats = {
    total: orders.length,
    pending: orders.filter(o => ['Pending', 'Confirmed', 'Preparing'].includes(o.status)).length,
    revenue: orders.filter(o => o.status === 'Delivered').reduce((s, o) => s + o.amount, 0) + 17800,
    rating: 4.8,
  }

  return (
    <div className="min-h-screen flex bg-cream">
      {/* Panel */}
      <div className="relative flex w-full max-w-7xl mx-auto bg-white shadow-xl overflow-hidden md:my-4 md:rounded-2xl" style={{ minHeight: 'calc(100vh - 2rem)' }}>

        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )} {/* SIDEBAR */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-brand-admin flex flex-col flex-shrink-0 transition-transform duration-300
          md:static md:w-56 md:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          {/* Logo */}
          <div className="px-5 py-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍔</span>
              <div>
                <p className="text-white font-black text-sm leading-tight">Campus Bites</p>
                <p className="text-white/50 text-[10px]">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {NAV_ITEMS.map(item => (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeNav === item.label
                    ? 'bg-white/15 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Admin user + logout */}
          <div className="px-4 py-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-base">👨‍💼</div>
              <div>
                <p className="text-white text-xs font-bold">LetsChill</p>
                <p className="text-white/40 text-[10px]">Administrator</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-white/60 hover:text-white bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-400/30 rounded-xl py-2 transition-all"
            >
              🚪 Logout
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 bg-cream overflow-y-auto pb-20 md:pb-0">
          {/* Top bar */}
          <div className="sticky top-0 bg-cream/90 backdrop-blur-md border-b border-cream-dark px-4 md:px-6 py-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              {/* Hamburger - mobile only */}
              <button
                className="md:hidden p-2 rounded-xl hover:bg-cream-dark transition-colors text-brand-dark"
                onClick={() => setSidebarOpen(true)}
              >
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round"/>
                </svg>
              </button>
              <div>
                <h1 className="text-base md:text-xl font-black text-brand-dark leading-tight">Good morning, Ravi 👋</h1>
                <p className="text-brand-dark/50 text-xs">Sunday, 26 Apr 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-2 rounded-xl hover:bg-cream-dark transition-colors">
                <span className="text-xl">🔔</span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-brand-accent rounded-full" />
              </button>
            </div>
          </div>

          <div className="px-3 md:px-6 py-4 md:py-6 space-y-4 md:space-y-6">
            {/* Stats cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Orders', value: stats.total, icon: '📦', color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Pending', value: stats.pending, icon: '⏳', color: 'text-brand-amber', bg: 'bg-amber-50' },
                { label: 'Revenue Today', value: `₹${stats.revenue.toLocaleString()}`, icon: '💰', color: 'text-brand-admin', bg: 'bg-green-50' },
                { label: 'Avg Rating', value: `${stats.rating} ⭐`, icon: '⭐', color: 'text-yellow-600', bg: 'bg-yellow-50' },
              ].map(stat => (
                <div key={stat.label} className="card p-5">
                  <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center text-xl mb-3`}>
                    {stat.icon}
                  </div>
                  <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                  <p className="text-brand-dark/50 text-xs mt-1 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Orders Table */}
            <div className="card overflow-hidden">
              {/* Table header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-cream-dark">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-brand-green rounded-full animate-pulse-dot" />
                  <h2 className="font-black text-brand-dark text-base">Live Orders</h2>
                  <span className="text-brand-dark/40 text-xs">Showing {filteredOrders.length} orders</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-0 border-b border-cream-dark px-2">
                {TABS.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 md:px-4 py-3 text-xs md:text-sm font-semibold border-b-2 transition-all whitespace-nowrap flex-shrink-0 ${
                      activeTab === tab
                        ? 'border-brand-accent text-brand-accent'
                        : 'border-transparent text-brand-dark/50 hover:text-brand-dark'
                    }`}
                  >
                    {tab}
                    {tab === 'Pending' && stats.pending > 0 && (
                      <span className="ml-1.5 bg-brand-accent text-white text-[10px] font-black px-1.5 py-0.5 rounded-full">
                        {stats.pending}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-cream/60">
                      {['Order ID', 'Student', 'Location', 'Items', 'Amount', 'Time', 'Status', 'Action'].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-xs font-bold text-brand-dark/50 uppercase tracking-wide whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr><td colSpan={8} className="text-center py-12 text-brand-dark/40">No orders in this category</td></tr>
                    ) : (
                      filteredOrders.map((order, i) => (
                        <tr key={order.id} className={`border-t border-cream-dark/50 hover:bg-cream/40 transition-colors ${i % 2 === 0 ? '' : 'bg-cream/30'}`}>
                          <td className="px-4 py-3.5 font-bold text-brand-accent">{order.id}</td>
                          <td className="px-4 py-3.5 font-semibold text-brand-dark whitespace-nowrap">{order.student}</td>
                          <td className="px-4 py-3.5 text-brand-dark/60 whitespace-nowrap">{order.hostel}, {order.room}</td>
                          <td className="px-4 py-3.5 text-brand-dark/70 max-w-[120px] truncate">{order.items}</td>
                          <td className="px-4 py-3.5 font-bold text-brand-dark">₹{order.amount}</td>
                          <td className="px-4 py-3.5 text-brand-dark/50 whitespace-nowrap">{order.time}</td>
                          <td className="px-4 py-3.5">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[order.status]}`}>{order.status}</span>
                          </td>
                          <td className="px-4 py-3.5">
                            {order.status === 'Delivered' || order.status === 'Cancelled' ? (
                              <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${order.status === 'Delivered' ? 'text-brand-admin' : 'text-red-500'}`}>
                                {order.status === 'Delivered' ? '✓ Done' : '✕ Cancelled'}
                              </span>
                            ) : (
                              <div className="flex items-center gap-1.5">
                                <button onClick={() => changeStatus(order.id)} className="text-xs font-semibold px-3 py-1.5 bg-brand-dark text-white rounded-lg hover:bg-brand-accent transition-colors whitespace-nowrap">Next Status ▸</button>
                                <button onClick={() => cancelOrder(order.id)} className="text-xs font-semibold px-2 py-1.5 text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">✕</button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden divide-y divide-cream-dark">
                {filteredOrders.length === 0 ? (
                  <p className="text-center py-10 text-brand-dark/40 text-sm">No orders in this category</p>
                ) : (
                  filteredOrders.map(order => (
                    <div key={order.id} className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-black text-brand-accent text-sm">{order.id}</span>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLE[order.status]}`}>{order.status}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-brand-dark text-sm">{order.student}</p>
                          <p className="text-brand-dark/50 text-xs">{order.hostel}, Room {order.room} · {order.time}</p>
                        </div>
                        <p className="font-black text-brand-dark text-base">₹{order.amount}</p>
                      </div>
                      <p className="text-brand-dark/60 text-xs bg-cream rounded-lg px-3 py-1.5">{order.items}</p>
                      <div className="flex gap-2 pt-1">
                        {order.status === 'Delivered' || order.status === 'Cancelled' ? (
                          <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${order.status === 'Delivered' ? 'text-brand-admin' : 'text-red-500'}`}>
                            {order.status === 'Delivered' ? '✓ Done' : '✕ Cancelled'}
                          </span>
                        ) : (
                          <>
                            <button onClick={() => changeStatus(order.id)} className="flex-1 text-xs font-semibold py-2 bg-brand-dark text-white rounded-lg hover:bg-brand-accent transition-colors">Next Status ▸</button>
                            <button onClick={() => cancelOrder(order.id)} className="text-xs font-semibold px-3 py-2 text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors">✕ Cancel</button>
                          </>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Bottom cards row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Trending */}
              <div className="card p-5">
                <h3 className="font-black text-brand-dark mb-4 text-sm">🔥 Trending Today</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Chicken Biryani', sold: 112, emoji: '🍛' },
                    { name: 'Cold Coffee', sold: 84, emoji: '🥤' },
                    { name: 'Pepperoni Pizza', sold: 67, emoji: '🍕' },
                  ].map((item, i) => (
                    <div key={item.name} className="flex items-center gap-3">
                      <span className="text-brand-dark/40 text-xs font-bold w-4">#{i + 1}</span>
                      <span className="text-xl">{item.emoji}</span>
                      <div className="flex-1">
                        <p className="text-brand-dark text-sm font-semibold">{item.name}</p>
                        <div className="h-1.5 bg-cream-dark rounded-full mt-1">
                          <div
                            className="h-full bg-brand-accent rounded-full"
                            style={{ width: `${(item.sold / 112) * 100}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-brand-dark/50 text-xs font-medium">{item.sold} sold</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Staff alerts */}
              <div className="card p-5">
                <h3 className="font-black text-brand-dark mb-4 text-sm">⚠️ Staff Alerts</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <span className="text-amber-500 text-lg">📦</span>
                    <div>
                      <p className="text-brand-dark text-xs font-bold">Low Stock Warning</p>
                      <p className="text-brand-dark/60 text-xs">Chicken Wings inventory below 15 units</p>
                    </div>
                  </div>
                  <div className="flex gap-3 bg-red-50 border border-red-200 rounded-xl p-3">
                    <span className="text-red-500 text-lg">🚨</span>
                    <div>
                      <p className="text-brand-dark text-xs font-bold">New Complaint</p>
                      <p className="text-brand-dark/60 text-xs">Order #1032 reported delayed delivery</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Mobile Bottom Nav */}
          <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 flex">
            {NAV_ITEMS.slice(0, 5).map(item => (
              <button
                key={item.label}
                onClick={() => { setActiveNav(item.label); setSidebarOpen(false) }}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2 text-[9px] font-semibold transition-colors ${
                  activeNav === item.label ? 'text-brand-accent' : 'text-brand-dark/40'
                }`}
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="leading-tight">{item.label.split(' ')[0]}</span>
              </button>
            ))}
          </nav>
        </main>
      </div>
    </div>
  )
}
