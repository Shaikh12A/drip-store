import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-ink border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h2 className="font-display text-5xl tracking-widest text-white mb-3">{t('footer.brand')}</h2>
            <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">{t('footer.tagline')}</p>
            <div className="flex gap-4 mt-6">
              {['IG', 'TW', 'TK'].map(s => (
                <button key={s} className="font-mono text-xs text-white/30 hover:text-neon-green transition-colors border border-white/10 hover:border-neon-green/30 px-3 py-1.5 rounded">
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-white/40 mb-4">Shop</h4>
            <div className="space-y-2">
              {['men', 'women', 'streetwear'].map(cat => (
                <Link key={cat} to={`/shop?cat=${cat}`} className="block font-body text-sm text-white/50 hover:text-white transition-colors capitalize">
                  {t(`nav.${cat}`)}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-mono text-xs tracking-widest uppercase text-white/40 mb-4">Info</h4>
            <div className="space-y-2">
              {['About', 'Careers', 'Sustainability', 'Contact'].map(item => (
                <a key={item} href="#" className="block font-body text-sm text-white/50 hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/20">© 2025 DRIP. {t('footer.rights')}</p>
          <p className="font-mono text-xs text-white/20">{t('footer.made')}</p>
        </div>
      </div>
    </footer>
  )
}