import { useState, useRef, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import products from '../data/products.json'

export default function ProductPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { addToCart, wishlist, toggleWishlist } = useCart()
  const [selectedSize, setSelectedSize] = useState(null)
  const [added, setAdded] = useState(false)
  const [activeTab, setActiveTab] = useState('description')
  const videoRef = useRef(null)

  const product = products.find(p => p.id === id)
  const related = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setSelectedSize(null)
    setAdded(false)
    videoRef.current?.play().catch(() => {})
  }, [id])

  if (!product) {
    return (
      <div className="bg-void min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-6xl text-white/10 mb-4">404</p>
          <button onClick={() => navigate('/shop')} className="font-mono text-sm text-neon-green">← Back to shop</button>
        </div>
      </div>
    )
  }

  const isWished = wishlist.includes(product.id)

  const handleAddToCart = () => {
    if (!selectedSize) return
    addToCart(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <main className="bg-void min-h-screen">
      {/* Video hero */}
      <section className="relative h-[60vh] md:h-[75vh] overflow-hidden">
        <video
          ref={videoRef}
          src={product.videoURL}
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/30 via-transparent to-void" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/40 to-transparent" />

        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => navigate(-1)}
          className="absolute top-24 left-6 md:left-16 flex items-center gap-2 font-mono text-xs text-white/50 hover:text-white transition-colors"
        >
          ← Back
        </motion.button>

        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-16 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs tracking-[0.3em] uppercase mb-2" style={{ color: product.accentColor }}>
              {product.category} ◆ {product.inStock ? t('product.inStock') : t('product.outOfStock')}
            </p>
            <h1 className="font-display text-5xl md:text-8xl tracking-wider text-white leading-none">
              {product.name}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Product details */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="font-display text-4xl text-white tracking-wider">₹{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="font-mono text-lg text-white/30 line-through">₹{product.originalPrice.toLocaleString()}</span>
              )}
              {product.originalPrice && (
                <span className="font-mono text-xs bg-neon-pink/20 text-neon-pink px-2 py-1 rounded-full">
                  SAVE ₹{(product.originalPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            <div className="flex gap-3 mb-8">
              <span className="font-mono text-xs text-white/40 border border-white/10 px-3 py-1.5 rounded-full">
                ✈ {t('product.free_shipping')}
              </span>
              <span className="font-mono text-xs text-white/40 border border-white/10 px-3 py-1.5 rounded-full">
                ↩ {t('product.returns')}
              </span>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-xs tracking-widest uppercase text-white/50">{t('product.size')}</p>
                {!selectedSize && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-mono text-xs text-neon-pink/70"
                  >
                    Select a size to continue
                  </motion.p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl font-mono text-sm transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-neon-green text-void font-bold shadow-lg shadow-neon-green/30'
                        : 'bg-carbon border border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 mb-8">
              <motion.button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                whileHover={selectedSize ? { scale: 1.02 } : {}}
                whileTap={selectedSize ? { scale: 0.98 } : {}}
                className={`flex-1 py-4 rounded-xl font-body font-bold text-sm tracking-widest uppercase transition-all duration-300 relative overflow-hidden ${
                  !selectedSize
                    ? 'bg-white/5 text-white/25 cursor-not-allowed'
                    : added
                    ? 'bg-neon-green text-void'
                    : 'bg-neon-green text-void hover:bg-neon-green/90 animate-glow-pulse'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={added ? 'added' : 'add'}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {added ? t('product.addedToCart') : t('product.addToCart')}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <motion.button
                onClick={() => toggleWishlist(product.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-4 rounded-xl border transition-all duration-200 ${
                  isWished
                    ? 'border-neon-pink bg-neon-pink/10 text-neon-pink'
                    : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white'
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={isWished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </motion.button>
            </div>

            <div>
              <div className="flex gap-6 border-b border-white/10 mb-6">
                {['description', 'details'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 font-mono text-xs tracking-widest uppercase transition-colors relative ${
                      activeTab === tab ? 'text-white' : 'text-white/30 hover:text-white/60'
                    }`}
                  >
                    {t(`product.${tab}`)}
                    {activeTab === tab && (
                      <motion.div layoutId="tabIndicator" className="absolute bottom-0 left-0 right-0 h-px bg-neon-green" />
                    )}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {activeTab === 'description' ? (
                    <p className="font-body text-white/50 leading-relaxed text-sm">{product.description}</p>
                  ) : (
                    <ul className="space-y-2">
                      {product.details.map((d, i) => (
                        <li key={i} className="flex items-center gap-3 font-body text-sm text-white/50">
                          <span className="w-1 h-1 rounded-full bg-neon-green flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative rounded-3xl overflow-hidden h-96 lg:h-auto"
          >
            <video
              src={product.videoURL}
              muted
              loop
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="font-mono text-xs text-white/30 tracking-widest">{product.name.toUpperCase()}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-16 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="font-display text-4xl md:text-5xl tracking-widest text-white">{t('product.related')}</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </main>
  )
}