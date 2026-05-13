import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const LANGUAGES = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'hi', label: 'हि', full: 'हिंदी' },
  { code: 'mr', label: 'म', full: 'मराठी' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const { t, i18n } = useTranslation()
  const { itemCount, setIsOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
    localStorage.setItem('drip_language', code)
    setLangOpen(false)
  }

  const currentLang =
    LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0]

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-void/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

          <Link
            to="/"
            className="font-display text-3xl tracking-widest text-white hover:text-neon-green transition-colors duration-300"
          >
            DRIP
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { to: '/', label: t('nav.home') },
              { to: '/shop', label: t('nav.shop') },
              { to: '/shop?cat=men', label: t('nav.men') },
              { to: '/shop?cat=women', label: t('nav.women') },
              { to: '/shop?cat=streetwear', label: t('nav.streetwear') },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="font-body text-sm tracking-widest uppercase text-white/70 hover:text-white transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">

            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(v => !v)}
                className="text-white/60 px-2 py-1 border border-white/10 rounded"
              >
                {currentLang.label}
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 top-10 bg-black border border-white/10 rounded"
                  >
                    {LANGUAGES.map(lang => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className="block px-4 py-2 text-sm text-white/70 hover:text-white"
                      >
                        {lang.full}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cart */}
            <button onClick={() => setIsOpen(true)} className="text-white">
              Cart ({itemCount})
            </button>

            {/* 🔥 LOGOUT (ONLY ADDITION) */}
            {user && (
              <button
                onClick={logout}
                className="px-4 py-1.5 rounded-full bg-red-500 text-white text-sm hover:bg-red-600 transition"
              >
                Logout
              </button>
            )}

            {/* Mobile menu */}
            <button onClick={() => setMenuOpen(v => !v)} className="md:hidden">
              ☰
            </button>

          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8"
          >
            {[
              { to: '/', label: t('nav.home') },
              { to: '/shop', label: t('nav.shop') },
              { to: '/shop?cat=men', label: t('nav.men') },
              { to: '/shop?cat=women', label: t('nav.women') },
              { to: '/shop?cat=streetwear', label: t('nav.streetwear') },
            ].map(({ to, label }) => (
              <Link key={to} to={to} className="text-4xl text-white">
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}