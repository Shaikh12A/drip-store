import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import ProductCard from '../components/ProductCard'
import products from '../data/products.json'

export default function ShopPage() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const activeCategory = searchParams.get('cat') || 'all'

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  const filtered = useMemo(() => {
    let list = [...products]
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory)
    if (debouncedSearch) list = list.filter(p =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    if (sort === 'priceLow') list.sort((a, b) => a.price - b.price)
    else if (sort === 'priceHigh') list.sort((a, b) => b.price - a.price)
    else list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
    return list
  }, [activeCategory, debouncedSearch, sort])

  const setCategory = (cat) => {
    if (cat === 'all') searchParams.delete('cat')
    else searchParams.set('cat', cat)
    setSearchParams(searchParams)
  }

  const categories = [
    { key: 'all', label: t('filters.all') },
    { key: 'men', label: t('filters.men') },
    { key: 'women', label: t('filters.women') },
    { key: 'streetwear', label: t('filters.streetwear') },
  ]

  return (
    <main className="bg-void min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-neon-green mb-2">SS25</p>
          <h1 className="font-display text-6xl md:text-8xl tracking-widest text-white">
            {t('nav.shop').toUpperCase()}
          </h1>
          <p className="font-body text-white/30 mt-2 text-sm font-mono">
            {filtered.length} {filtered.length === 1 ? t('cart.item') : t('cart.items')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          <div className="relative flex-1">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('filters.search')}
              className="w-full bg-carbon border border-white/10 rounded-xl pl-11 pr-4 py-3 font-body text-sm text-white placeholder-white/25 outline-none focus:border-neon-green/40 transition-colors"
            />
          </div>

          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="bg-carbon border border-white/10 rounded-xl px-4 py-3 font-body text-sm text-white/70 outline-none focus:border-white/30 transition-colors cursor-pointer"
          >
            <option value="newest">{t('filters.newest')}</option>
            <option value="priceLow">{t('filters.priceLow')}</option>
            <option value="priceHigh">{t('filters.priceHigh')}</option>
          </select>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-12 flex-wrap"
        >
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`relative px-5 py-2 rounded-full font-mono text-xs tracking-widest uppercase transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'text-void bg-neon-green'
                  : 'text-white/50 border border-white/10 hover:text-white hover:border-white/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 gap-4"
            >
              <div className="font-display text-8xl text-white/5">VOID</div>
              <p className="font-body text-white/30 text-sm">No pieces found. Try a different search.</p>
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory + debouncedSearch + sort}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}