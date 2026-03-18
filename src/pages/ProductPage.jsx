import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../lib/api'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import StarRating from '../components/ui/StarRating'
import { ArrowLeft, Heart, Plus, Minus, Check, Truck, Shield, RotateCcw } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProductPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [wished, setWished] = useState(false)
  const [myRating, setMyRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { addToCart } = useCart()
  const { user } = useAuth()

  const load = async () => {
    try {
      const p = await api.getProduct(slug)
      setProduct(p)
      if (user) {
        const ids = await api.getWishlistIds()
        setWished(ids.includes(p.id))
      }
    } catch(e) { console.error(e) }
    finally { setLoading(false) }
  }
  useEffect(() => { load() }, [slug, user])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!product) return <div className="text-center py-20 text-ink-400 font-display text-2xl">Not found</div>

  const disc = product.compare_at_price ? Math.round((1 - product.price / product.compare_at_price) * 100) : 0

  const handleCart = () => { addToCart(product, qty); toast.success('Added to cart') }
  const handleWish = async () => {
    if (!user) { toast.error('Sign in to save items'); return }
    const { added } = await api.toggleWishlist(product.id)
    setWished(added); toast(added ? '♥ Saved to wishlist' : '♡ Removed', { icon: null })
  }
  const handleReview = async (e) => {
    e.preventDefault()
    if (!user) { toast.error('Sign in to review'); return }
    if (!myRating) { toast.error('Select a rating'); return }
    setSubmitting(true)
    try {
      await api.createReview({ product_id: product.id, rating: myRating, comment: reviewText })
      toast.success('Review submitted!')
      setMyRating(0); setReviewText('')
      load()
    } catch(err) { toast.error(err.message) }
    finally { setSubmitting(false) }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 fade-in">
      <Link to="/shop" className="inline-flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-ink-400 hover:text-ink-900 mb-10 transition-colors group">
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
      </Link>

      <div className="grid lg:grid-cols-2 gap-16 mb-20">
        {/* Images */}
        <div className="space-y-3">
          <div className="overflow-hidden bg-ink-100 aspect-[4/5]">
            <img src={product.images?.[activeImg] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80'}
              alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`w-20 aspect-square overflow-hidden border-2 transition-all ${activeImg === i ? 'border-gold-500' : 'border-transparent hover:border-ink-200'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          {product.badge && <p className="text-[9px] tracking-[0.25em] uppercase text-gold-500 mb-4 font-medium">{product.badge}</p>}
          <h1 className="font-display text-4xl lg:text-5xl font-light text-ink-900 mb-4">{product.name}</h1>
          <StarRating rating={product.avg_rating||0} count={product.review_count} size={14} />

          <div className="flex items-baseline gap-4 my-6">
            <span className="font-display text-4xl font-light text-ink-900">${product.price}</span>
            {product.compare_at_price > product.price && (
              <>
                <span className="text-lg text-ink-400 line-through font-display">${product.compare_at_price}</span>
                <span className="text-xs bg-red-500 text-white px-2 py-1 font-medium">−{disc}%</span>
              </>
            )}
          </div>

          <p className="text-ink-600 leading-relaxed text-sm mb-6">{product.description}</p>

          {product.features?.length > 0 && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {product.features.map(f => (
                  <span key={f} className="flex items-center gap-1.5 text-[10px] tracking-wider uppercase text-ink-600 border border-ink-200 px-2.5 py-1.5">
                    <Check size={9} className="text-gold-500" /> {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center border border-ink-200">
              <button onClick={() => setQty(Math.max(1, qty-1))} className="w-10 h-10 flex items-center justify-center hover:bg-ink-50 text-ink-600"><Minus size={13}/></button>
              <span className="w-10 text-center text-sm font-medium">{qty}</span>
              <button onClick={() => setQty(qty+1)} className="w-10 h-10 flex items-center justify-center hover:bg-ink-50 text-ink-600"><Plus size={13}/></button>
            </div>
            <span className="text-xs text-ink-400 tracking-wider">{product.stock_quantity} in stock</span>
          </div>

          <div className="flex gap-3 mb-8">
            <button onClick={handleCart} disabled={!product.stock_quantity}
              className="flex-1 btn-gold text-ink-900 py-4 text-xs tracking-[0.18em] uppercase font-medium disabled:opacity-50 disabled:cursor-not-allowed">
              {product.stock_quantity ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <button onClick={handleWish} className={`w-12 h-12 flex items-center justify-center border transition-all ${wished ? 'border-red-300 text-red-400 bg-red-50' : 'border-ink-200 text-ink-500 hover:border-ink-400'}`}>
              <Heart size={16} className={wished ? 'fill-current' : ''} />
            </button>
            <button onClick={() => { handleCart(); window.location.href = '/cart' }}
              className="flex-1 bg-ink-900 text-white py-4 text-xs tracking-[0.18em] uppercase hover:bg-ink-700 transition-colors">
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-ink-100 pt-6">
            {[[Truck,'Free Shipping','$100+'],[RotateCcw,'30-Day Returns','Easy'],[Shield,'Authentic','Guaranteed']].map(([Icon,t,s]) => (
              <div key={t} className="text-center">
                <Icon size={16} className="text-gold-500 mx-auto mb-1" />
                <p className="text-[10px] tracking-wider uppercase text-ink-700 font-medium">{t}</p>
                <p className="text-[10px] text-ink-400">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="border-t border-ink-100 pt-16">
        <h2 className="font-display text-3xl font-light text-ink-900 mb-8">Customer Reviews ({product.reviews?.length || 0})</h2>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            {product.reviews?.length === 0 && <p className="text-ink-400 text-sm">No reviews yet. Be the first to share your experience.</p>}
            {product.reviews?.map(r => (
              <div key={r.id} className="bg-white border border-ink-100 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-ink-900 text-gold-400 flex items-center justify-center text-xs font-bold font-display">
                      {r.full_name?.[0] || r.email?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-800">{r.full_name || 'Customer'}</p>
                      <StarRating rating={r.rating} size={11} showCount={false} />
                    </div>
                  </div>
                  <span className="text-[10px] text-ink-400 tracking-wider">{new Date(r.created_at).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-ink-600 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
          <div className="bg-white border border-ink-100 p-6">
            <h3 className="text-xs tracking-[0.15em] uppercase text-ink-700 font-medium mb-5">Share Your Experience</h3>
            <form onSubmit={handleReview}>
              <div className="flex gap-1 mb-5">
                <StarRating rating={myRating} size={28} interactive onRate={setMyRating} showCount={false} />
              </div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)}
                placeholder="Describe your experience…"
                rows={4} className="w-full px-4 py-3 border border-ink-200 text-sm outline-none focus:border-ink-600 transition-colors resize-none text-ink-700 mb-4" />
              <button type="submit" disabled={submitting}
                className="w-full py-3 bg-ink-900 text-white text-xs tracking-[0.18em] uppercase hover:bg-ink-700 transition-colors disabled:opacity-60">
                {submitting ? 'Submitting…' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
