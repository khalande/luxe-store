import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import ProductCard from '../components/product/ProductCard'
import { useAuth } from '../context/AuthContext'
import { Search, SlidersHorizontal } from 'lucide-react'

const CATS = [['all','All'],['electronics','Electronics'],['fashion','Fashion'],['beauty','Beauty'],['home','Home'],['sports','Sports']]
const SORTS = [['newest','Newest'],['price_asc','Price ↑'],['price_desc','Price ↓'],['rating','Top Rated'],['name','A–Z']]

export default function ShopPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [wishlistIds, setWishlistIds] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()
  const { user } = useAuth()
  const category = searchParams.get('category') || 'all'
  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'newest'
  const [localSearch, setLocalSearch] = useState(search)

  const load = useCallback(async () => {
    setLoading(true)
    try { setProducts(await api.getProducts({ category: category === 'all' ? '' : category, search, sort })) }
    catch(e) { console.error(e) }
    finally { setLoading(false) }
  }, [category, search, sort])

  useEffect(() => { load() }, [load])
  useEffect(() => { if (user) api.getWishlistIds().then(setWishlistIds).catch(() => {}) }, [user])

  const set = (k, v) => {
    const p = new URLSearchParams(searchParams)
    if (!v || v === 'all' || v === 'newest') p.delete(k); else p.set(k, v)
    setSearchParams(p)
  }

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="bg-ink-900 py-14 text-center">
        <p className="text-[9px] tracking-[0.25em] uppercase text-gold-500 mb-3">Curated Selection</p>
        <h1 className="font-display text-5xl font-light text-white">The Collection</h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10 flex-wrap items-center">
          <div className="flex gap-2 flex-wrap">
            {CATS.map(([val, label]) => (
              <button key={val} onClick={() => set('category', val)}
                className={`px-4 py-2 text-[10px] tracking-[0.15em] uppercase transition-all ${category === val ? 'bg-ink-900 text-gold-400' : 'bg-white text-ink-500 hover:bg-ink-900 hover:text-white border border-ink-200'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex gap-3 ml-auto">
            <form onSubmit={e => { e.preventDefault(); set('search', localSearch) }} className="flex items-center gap-2 border border-ink-200 bg-white px-3 py-2">
              <input value={localSearch} onChange={e => setLocalSearch(e.target.value)} placeholder="Search…"
                className="text-xs outline-none w-36 text-ink-600 tracking-wider" />
              <Search size={12} className="text-ink-400 cursor-pointer" />
            </form>
            <select value={sort} onChange={e => set('sort', e.target.value)}
              className="text-[10px] tracking-[0.12em] uppercase border border-ink-200 bg-white text-ink-600 px-3 py-2 outline-none cursor-pointer">
              {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        </div>

        <p className="text-xs text-ink-400 tracking-wider mb-6">{products.length} pieces</p>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-3xl text-ink-300 mb-4">No results found</p>
            <button onClick={() => setSearchParams({})} className="text-xs tracking-[0.15em] uppercase text-gold-500 hover:text-gold-600">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map(p => <ProductCard key={p.id} product={p} wishlistIds={wishlistIds} onWishlistChange={() => user && api.getWishlistIds().then(setWishlistIds)} />)}
          </div>
        )}
      </div>
    </div>
  )
}
