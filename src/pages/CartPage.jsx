import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { Trash2, Plus, Minus } from 'lucide-react'

export default function CartPage() {
  const { items, removeFromCart, updateQty, subtotal, count } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const ship = subtotal > 100 ? 0 : 9.99
  const tax = +(subtotal * 0.08).toFixed(2)
  const total = +(subtotal + ship + tax).toFixed(2)

  if (!items.length) return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-center fade-in">
      <p className="font-display text-5xl font-light text-ink-300 mb-6">Your cart is empty</p>
      <Link to="/shop" className="btn-gold text-ink-900 text-xs tracking-[0.18em] uppercase px-10 py-4 font-medium inline-block">Explore Collection</Link>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 fade-in">
      <h1 className="font-display text-4xl font-light text-ink-900 mb-10">Shopping Cart <span className="text-ink-400 text-2xl">({count})</span></h1>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => (
            <div key={item.product_id} className="bg-white border border-ink-100 p-5 flex gap-5">
              <Link to={`/product/${item.slug}`}>
                <img src={item.image} alt={item.name} className="w-24 h-28 object-cover bg-ink-100" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <Link to={`/product/${item.slug}`} className="font-display text-lg font-light text-ink-900 hover:text-gold-600 transition-colors">{item.name}</Link>
                  <button onClick={() => removeFromCart(item.product_id)} className="text-ink-300 hover:text-red-400 transition-colors flex-shrink-0"><Trash2 size={15}/></button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-ink-200">
                    <button onClick={() => updateQty(item.product_id, item.quantity-1)} className="w-9 h-9 flex items-center justify-center hover:bg-ink-50 text-ink-600"><Minus size={12}/></button>
                    <span className="w-9 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product_id, item.quantity+1)} className="w-9 h-9 flex items-center justify-center hover:bg-ink-50 text-ink-600"><Plus size={12}/></button>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-xl font-light">${(item.price * item.quantity).toFixed(2)}</p>
                    <p className="text-xs text-ink-400">${item.price} each</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="bg-ink-900 p-7 sticky top-28">
            <h2 className="font-display text-xl text-white font-light mb-6">Summary</h2>
            <div className="space-y-3 text-sm border-b border-ink-700 pb-5 mb-5">
              {items.map(i => <div key={i.product_id} className="flex justify-between"><span className="text-ink-400 truncate max-w-[170px]">{i.name} ×{i.quantity}</span><span className="text-white">${(i.price*i.quantity).toFixed(2)}</span></div>)}
            </div>
            <div className="space-y-2 text-sm mb-6">
              <div className="flex justify-between"><span className="text-ink-400">Shipping</span><span className={ship===0 ? 'text-gold-400' : 'text-white'}>{ship===0 ? 'Complimentary' : `$${ship}`}</span></div>
              <div className="flex justify-between"><span className="text-ink-400">Tax</span><span className="text-white">${tax}</span></div>
              <div className="flex justify-between font-medium text-base border-t border-ink-700 pt-3 mt-3"><span className="text-white">Total</span><span className="font-display text-xl text-gold-400">${total}</span></div>
            </div>
            <button onClick={() => user ? navigate('/checkout') : navigate('/auth?redirect=/checkout')}
              className="btn-gold w-full py-4 text-ink-900 text-xs tracking-[0.18em] uppercase font-medium">
              {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
            </button>
            <Link to="/shop" className="block text-center mt-4 text-xs text-ink-500 hover:text-ink-300 tracking-wider uppercase transition-colors">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
