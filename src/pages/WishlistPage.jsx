import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import ProductCard from '../components/product/ProductCard'

export default function WishlistPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [ids, setIds] = useState([])
  const { user } = useAuth()

  const load = async () => {
    if (!user) { setLoading(false); return }
    const data = await api.getWishlist()
    setProducts(data); setIds(data.map(p => p.id)); setLoading(false)
  }
  useEffect(() => { load() }, [user])

  if (!user) return (
    <div className="text-center py-28 fade-in">
      <p className="font-display text-4xl font-light text-ink-400 mb-6">Sign in to view your wishlist</p>
      <Link to="/auth" className="btn-gold text-ink-900 text-xs tracking-[0.18em] uppercase px-10 py-4 font-medium inline-block">Sign In</Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 fade-in">
      <div className="bg-ink-900 -mx-6 -mt-10 px-6 py-14 mb-10 text-center">
        <p className="text-[9px] tracking-[0.25em] uppercase text-gold-500 mb-3">Saved Items</p>
        <h1 className="font-display text-5xl font-light text-white">My Wishlist <span className="text-ink-500 text-3xl">({products.length})</span></h1>
      </div>
      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-display text-3xl font-light text-ink-400 mb-6">Your wishlist is empty</p>
          <Link to="/shop" className="btn-gold text-ink-900 text-xs tracking-[0.18em] uppercase px-10 py-4 font-medium inline-block">Discover Collection</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map(p => <ProductCard key={p.id} product={p} wishlistIds={ids} onWishlistChange={load} />)}
        </div>
      )}
    </div>
  )
}
