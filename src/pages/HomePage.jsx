import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import ProductCard from '../components/product/ProductCard'
import { ChevronRight, Truck, Shield, RotateCcw, Star } from 'lucide-react'

const CATS = [
  ['electronics','Electronics','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=70'],
  ['fashion','Fashion','https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=70'],
  ['beauty','Beauty','https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=70'],
  ['home','Home','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=70'],
  ['sports','Sports','https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=70'],
]

export default function HomePage() {
  const [featured, setFeatured] = useState([])
  useEffect(() => { api.getProducts({ featured: '1' }).then(setFeatured).catch(console.error) }, [])

  return (
    <div className="fade-in">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-ink-900">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80" alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/60 via-ink-900/40 to-ink-900" />
        </div>
        <div className="relative text-center px-6 max-w-4xl mx-auto">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-8 fade-up">Maison de Qualité · Est. 2024</p>
          <h1 className="font-display text-7xl md:text-9xl font-light text-white leading-none mb-8 fade-up-1">
            Crafted<br/><em className="italic text-gold-300 not-italic">for</em> Life
          </h1>
          <p className="text-ink-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto fade-up-2">
            Premium goods selected for their exceptional quality, design, and enduring value.
          </p>
          <div className="flex gap-4 justify-center fade-up-3">
            <Link to="/shop" className="btn-gold text-ink-900 text-xs tracking-[0.18em] uppercase px-10 py-4 font-medium">
              Explore Collection
            </Link>
            <Link to="/about" className="text-xs tracking-[0.18em] uppercase text-ink-300 border border-ink-600 hover:border-ink-400 hover:text-white transition-all px-10 py-4">
              Our Story
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-600 animate-bounce">
          <div className="w-px h-12 bg-ink-700" />
          <p className="text-[9px] tracking-[0.25em] uppercase">Scroll</p>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[9px] tracking-[0.25em] uppercase text-gold-500 mb-3">Curated for you</p>
            <h2 className="font-display text-4xl font-light text-ink-900">Our Collections</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {CATS.map(([slug, label, img]) => (
              <Link key={slug} to={`/shop?category=${slug}`}
                className="group relative overflow-hidden aspect-[3/4] hover:shadow-xl transition-shadow duration-500">
                <img src={img} alt={label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-white text-xs tracking-[0.15em] uppercase font-medium">{label}</p>
                  <div className="w-0 group-hover:w-8 h-px bg-gold-400 transition-all duration-300 mt-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-20 bg-ink-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[9px] tracking-[0.25em] uppercase text-gold-500 mb-2">Handpicked</p>
              <h2 className="font-display text-4xl font-light text-ink-900">Featured Pieces</h2>
            </div>
            <Link to="/shop" className="text-xs tracking-[0.12em] uppercase text-ink-500 hover:text-ink-900 flex items-center gap-2 transition-colors group">
              View All <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 0.1}s` }} className="fade-up">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="py-16 bg-ink-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[[Truck,'Complimentary Shipping','On all orders over $100'],[Shield,'Authenticity Guarantee','Every product verified'],[RotateCcw,'30-Day Returns','No questions asked'],[Star,'Curated Excellence','Handpicked for quality']].map(([Icon,t,s]) => (
              <div key={t} className="flex flex-col items-center text-center gap-3">
                <Icon size={20} className="text-gold-400" />
                <div>
                  <p className="text-white text-xs tracking-[0.1em] uppercase font-medium mb-1">{t}</p>
                  <p className="text-ink-500 text-xs">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
