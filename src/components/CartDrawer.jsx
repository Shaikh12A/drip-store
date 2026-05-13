import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { t } = useTranslation()
  const { items, isOpen, setIsOpen, removeFromCart, updateQty, total, itemCount } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-void/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-carbon border-l border-white/10 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="font-display text-2xl tracking-widest text-white">{t('cart.title')}</h2>
                <p className="font-mono text-xs text-white/40 mt-0.5">
                  {itemCount} {itemCount === 1 ? t('cart.item') : t('cart.items')}
                </p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-48 gap-3"
                  >
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/20">
                      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                      <line x1="3" y1="6" x2="21" y2="6"/>
                      <path d="M16 10a4 4 0 0 1-8 0"/>
                    </svg>
                    <p className="font-body text-white/40 text-sm">{t('cart.empty')}</p>
                    <p className="font-body text-white/25 text-xs text-center">{t('cart.emptyDesc')}</p>
                  </motion.div>
                ) : (
                  items.map(item => (
                    <motion.div
                      key={item.key}
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40, height: 0 }}
                      className="flex gap-4 bg-slate/50 rounded-xl p-3 border border-white/5"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-mist flex-shrink-0">
                        <video
                          src={item.videoURL}
                          muted
                          loop
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-medium text-white text-sm truncate">{item.name}</p>
                        <p className="font-mono text-xs text-white/40 mt-0.5">
                          {t('product.size')}: {item.size}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(item.key, -1)}
                              className="w-6 h-6 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 text-xs flex items-center justify-center transition-colors"
                            >−</button>
                            <motion.span key={item.qty} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="font-mono text-sm text-white w-4 text-center">{item.qty}</motion.span>
                            <button
                              onClick={() => updateQty(item.key, 1)}
                              className="w-6 h-6 rounded-full border border-white/20 text-white/60 hover:text-white hover:border-white/40 text-xs flex items-center justify-center transition-colors"
                            >+</button>
                          </div>
                          <div className="flex items-center gap-3">
                            <motion.span key={item.qty * item.price} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-mono text-sm text-neon-green">
                              ₹{(item.price * item.qty).toLocaleString()}
                            </motion.span>
                            <button onClick={() => removeFromCart(item.key)} className="text-white/25 hover:text-neon-pink transition-colors">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-white/60">{t('cart.total')}</span>
                  <motion.span key={total} initial={{ scale: 1.1 }} animate={{ scale: 1 }} className="font-display text-2xl text-white tracking-wider">
                    ₹{total.toLocaleString()}
                  </motion.span>
                </div>
                <button className="w-full bg-neon-green text-void font-body font-bold py-4 rounded-xl tracking-widest uppercase text-sm hover:bg-neon-green/90 transition-colors animate-glow-pulse">
                  {t('cart.checkout')}
                </button>
                <button onClick={() => setIsOpen(false)} className="w-full text-white/40 font-body text-sm hover:text-white transition-colors">
                  {t('cart.continueShopping')} →
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}