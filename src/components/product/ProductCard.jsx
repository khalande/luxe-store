import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import StarRating from '../ui/StarRating'
import toast from 'react-hot-toast'
import { useState } from 'react'

export default function ProductCard({ product, wishlistIds = [], onWishlistChange }) {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const [wished, setWished] = useState(wishlistIds.includes(product.id))
  const disc = product.compare_at_price ? Math.round((1 - product.price / product.compare_at_price) * 100) : 0

  const handleCart = (e) => {
    e.preventDefault()
    addToCart(product)
    toast.success(`${product.name.split(' ').slice(0,2).join(' ')} added`)
  }
  const handleWish = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Sign in to save items'); return }
    const { added } = await api.toggleWishlist(product.id)
    setWished(added)
    toast(added ? '♥ Saved' : '♡ Removed', { icon: null })
    onWishlistChange?.()
  }

  return (
    <Link to={`/product/${product.slug}`} className="product-card group block bg-white border border-ink-100 hover:border-ink-200 hover:shadow-xl hover:shadow-ink-900/5 transition-all duration-500">
      <div className="relative overflow-hidden" style={{ height: 280 }}>
        <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'}
          alt={product.name} className="card-img w-full h-full object-cover" loading="lazy" />
        <div className="card-overlay absolute inset-0 bg-ink-900/40 flex items-end justify-center pb-5">
          <button onClick={handleCart} className="btn-gold text-ink-900 text-xs tracking-[0.12em] uppercase px-6 py-2.5 font-medium">
            Add to Cart
          </button>
        </div>
        {product.badge && (
          <div className="absolute top-3 left-3 bg-ink-900 text-gold-400 text-[9px] tracking-[0.18em] uppercase px-2.5 py-1 font-medium">
            {product.badge}
          </div>
        )}
        <button onClick={handleWish} className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-all ${wished ? 'text-red-500' : 'text-white/70 hover:text-white'}`}>
          <Heart size={15} className={wished ? 'fill-current' : ''} />
        </button>
        {disc > 0 && <div className="absolute bottom-3 right-3 bg-red-500 text-white text-[10px] px-2 py-0.5 font-bold">−{disc}%</div>}
      </div>
      <div className="p-4 border-t border-ink-100">
        <p className="text-[9px] tracking-[0.18em] uppercase text-ink-400 mb-1 font-medium">{product.category}</p>
        <h3 className="font-display text-base font-light text-ink-800 mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center justify-between">
          <StarRating rating={product.avg_rating||0} count={product.review_count} size={11} />
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg text-ink-900">${product.price}</span>
            {product.compare_at_price && <span className="text-xs text-ink-400 line-through">${product.compare_at_price}</span>}
          </div>
        </div>
      </div>
    </Link>
  )
}
