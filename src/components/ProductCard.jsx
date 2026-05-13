import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../context/CartContext'


export default function ProductCard({ product, index = 0 }) {
  const { t } = useTranslation()
  const { wishlist, toggleWishlist } = useCart()
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const isWished = wishlist.includes(product.id)

  const handleMouseEnter = () => {
    setHovered(true)
    videoRef.current?.play().catch(() => {})
  }
  const handleMouseLeave = () => {
    setHovered(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link to={`/product/${product.id}`}>
        <motion.div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          whileHover={{ scale: 1.03, rotate: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden bg-carbon border border-white/5 aspect-[3/4] cursor-pointer"
          style={{ background: product.thumbnailColor }}
        >
          <video
            ref={videoRef}
            src={product.videoURL}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              hovered ? 'opacity-100 scale-105 brightness-110' : 'opacity-70 scale-100'
            }`}
          />
          <img
  src={product.image}
  alt={product.name}
  className="w-full h-80 object-cover rounded-2xl"
/>

          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />

          <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
          }} />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <motion.span
                animate={{ boxShadow: ['0 0 8px rgba(57,255,106,0.4)', '0 0 20px rgba(57,255,106,0.8)', '0 0 8px rgba(57,255,106,0.4)'] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="font-mono text-[10px] uppercase tracking-widest bg-neon-green text-void px-2 py-0.5 rounded-full font-bold"
              >
                {t('home.newDrop')}
              </motion.span>
            )}
            {product.originalPrice && (
              <span className="font-mono text-[10px] uppercase tracking-widest bg-neon-pink/90 text-white px-2 py-0.5 rounded-full font-bold">
                SALE
              </span>
            )}
          </div>

          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product.id) }}
            className="absolute top-3 right-3 p-2 rounded-full bg-void/60 backdrop-blur-sm border border-white/10 transition-all hover:border-neon-pink/40 hover:bg-void/80"
          >
            <motion.svg
              animate={{ scale: isWished ? [1, 1.3, 1] : 1 }}
              width="14" height="14" viewBox="0 0 24 24"
              fill={isWished ? '#ff2d78' : 'none'}
              stroke={isWished ? '#ff2d78' : 'white'}
              strokeWidth="1.5"
              className="opacity-70"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </motion.svg>
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="font-mono text-[10px] tracking-widest uppercase mb-1"
               style={{ color: product.accentColor }}>
              {product.category}
            </p>
            <h3 className="font-display text-xl tracking-wide text-white mb-2 leading-none">{product.name}</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-white">₹{product.price.toLocaleString()}</span>
                {product.originalPrice && (
                  <span className="font-mono text-xs text-white/35 line-through">₹{product.originalPrice.toLocaleString()}</span>
                )}
              </div>
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: hovered ? 1 : 0, width: hovered ? 'auto' : 0 }}
                className="overflow-hidden"
              >
                <span className="font-mono text-xs text-neon-green/80 whitespace-nowrap">View →</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
}