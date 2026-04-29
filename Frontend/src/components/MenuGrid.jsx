import { useState, useMemo } from 'react'
import menuData from '../data/menu.json'
import FoodCard from './FoodCard'

const CATEGORIES = ['All', 'Meals', 'Snacks', 'Drinks', 'Desserts', 'Late Night']
const CATEGORY_EMOJI = { All: '🍽️', Meals: '🍱', Snacks: '🥨', Drinks: '🧃', Desserts: '🍮', 'Late Night': '🌙' }

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return menuData.filter(item => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [activeCategory, search])

  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Section header */}
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-black text-brand-dark mb-2">
          What are you craving? 
        </h2>
        <p className="text-brand-dark/60">Curated flavours from the best campus spots</p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat ? 'tab-active' : 'tab-inactive'
            }`}
          >
            <span>{CATEGORY_EMOJI[cat]}</span>
            <span>{cat}</span>
          </button>
        ))}
      </div>

      {/* Search bar */}
      <div className="relative mb-6">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark/40 text-lg">🔍</span>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search for biryani, chai, momos..."
          className="w-full pl-12 pr-4 py-3 bg-white border border-cream-darker rounded-2xl text-brand-dark placeholder-brand-dark/40 focus:outline-none focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 transition-all"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark/40 hover:text-brand-accent">✕</button>
        )}
      </div>

      {/* Result count */}
      <p className="text-sm text-brand-dark/50 mb-6 font-medium">
        Showing <span className="text-brand-accent font-bold">{filtered.length}</span> item{filtered.length !== 1 ? 's' : ''}
        {activeCategory !== 'All' && ` in ${activeCategory}`}
        {search && ` for "${search}"`}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(item => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-xl font-bold text-brand-dark/60">Nothing found</p>
          <p className="text-brand-dark/40 text-sm mt-1">Try a different category or search term</p>
        </div>
      )}
    </section>
  )
}
