import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaArrowRight } from 'react-icons/fa'
import ProductCard from '../components/ProductCard'
import products from '../data/products.json'

function RevealText({ children, delay = 0, className = '' }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.8,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  )
}

function CategoryBanner({ videoURL, title, sub, color, to, delay = 0 }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      <Link to={to}>
        <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden group cursor-pointer">
          <video
            ref={videoRef}
            src={videoURL}
            muted
            loop
            playsInline
            preload="none"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />

          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <p
              className="font-mono text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color }}
            >
              {sub}
            </p>

            <h3 className="font-display text-4xl md:text-5xl text-white tracking-widest">
              {title}
            </h3>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '4rem' }}
              transition={{ duration: 0.6, delay: delay + 0.4 }}
              className="h-0.5 mt-4"
              style={{ background: color }}
            />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function HomePage() {
  const { t } = useTranslation()

  const heroVideoRef = useRef(null)

  const featured = products.filter((p) => p.isNew).slice(0, 4)
  const trending = products.slice(0, 4)

 useEffect(() => {
  const video = heroVideoRef.current

  if (video) {
    video.muted = true

    video.play().catch((err) => {
      console.log(err)
    })
  }
}, [])

  return (
    <main className="bg-black min-h-screen overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        <video
          ref={heroVideoRef}
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover scale-105 opacity-70"
        />

        {/* overlays */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/20" />

        {/* animated glow */}
        <motion.div
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity
          }}
          className="absolute w-[700px] h-[700px] bg-purple-500/20 rounded-full blur-3xl"
        />

        {/* content */}
        <div className="relative z-10 max-w-7xl w-full px-6 md:px-16">

          <div className="max-w-4xl">

            <RevealText delay={0.1}>
              <p className="font-mono text-neon-green tracking-[0.4em] uppercase text-xs mb-6">
                ◆ LIMITED DROP ◆ SS25 COLLECTION
              </p>
            </RevealText>

            <RevealText
              delay={0.2}
              className="font-display text-[clamp(4rem,13vw,11rem)] leading-none text-white"
            >
              WEAR
            </RevealText>

            <RevealText
              delay={0.35}
              className="font-display text-[clamp(4rem,13vw,11rem)] leading-none text-neon-green"
            >
              THE FUTURE
            </RevealText>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-8 text-white/60 text-lg max-w-2xl leading-relaxed"
            >
              Premium futuristic streetwear crafted for the next generation.
              A fusion of luxury silhouettes, cyberpunk aesthetics,
              and cinematic fashion culture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap items-center gap-4 mt-10"
            >

              <Link to="/shop">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-full bg-neon-green text-black font-bold tracking-widest uppercase text-sm flex items-center gap-3 shadow-[0_0_30px_rgba(57,255,20,0.4)]"
                >
                  Shop Now
                  <FaArrowRight />
                </motion.button>
              </Link>

              <button className="px-10 py-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-300 uppercase tracking-widest text-sm">
                Explore Collection
              </button>

            </motion.div>

          </div>

        </div>

        {/* scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <p className="text-white/30 text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>

      </section>

      {/* FEATURED */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-14"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-neon-green mb-3">
              DROP_001
            </p>

            <h2 className="font-display text-5xl md:text-7xl text-white tracking-widest">
              FEATURED
            </h2>
          </div>

          <Link
            to="/shop"
            className="hidden md:block text-white/40 hover:text-neon-green transition-colors tracking-widest text-sm"
          >
            VIEW ALL →
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

      </section>

      {/* CATEGORY */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-pink-500 mb-3">
            CURATED
          </p>

          <h2 className="font-display text-5xl md:text-7xl text-white tracking-widest">
            COLLECTIONS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <CategoryBanner
            src="/videos/men.mp4"
            title="MEN"
            sub="NEW ARRIVALS"
            color="#00e5ff"
            to="/shop?cat=men"
          />

          <CategoryBanner
            src="/videos/women.mp4"
            title="WOMEN"
            sub="SS25 DROP"
            color="#ff2d78"
            to="/shop?cat=women"
          />

          <CategoryBanner
            src="/videos/street.mp4"
            title="STREETWEAR"
            sub="FUTURE CULTURE"
            color="#b347ff"
            to="/shop?cat=streetwear"
          />

        </div>

      </section>

      {/* TRENDING */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-14"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-purple-400 mb-3">
              TRENDING
            </p>

            <h2 className="font-display text-5xl md:text-7xl text-white tracking-widest">
              HOT DROPS
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {trending.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

      </section>

      {/* PROMO VIDEO */}
      <section className="relative h-[500px] mx-6 md:mx-16 rounded-3xl overflow-hidden mb-24">

        <video
          src="/videos/promo.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 h-full flex items-center px-10 md:px-20">

          <div className="max-w-2xl">

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-mono text-xs tracking-[0.3em] uppercase text-neon-green mb-4"
            >
              LIMITED EDITION ◆ 48 HOURS ONLY
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-5xl md:text-7xl text-white leading-none tracking-wider"
            >
              CHROME
              <br />
              MOTO
              <br />
              JACKET
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/60 max-w-lg"
            >
              Engineered for future street culture.
              Precision-crafted oversized silhouette with metallic detailing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Link to="/shop">
                <button className="px-8 py-4 rounded-full border border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-all duration-300 uppercase tracking-widest text-sm">
                  Explore Now →
                </button>
              </Link>
            </motion.div>

          </div>

        </div>

      </section>

    </main>
  )
}