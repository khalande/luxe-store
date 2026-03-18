import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { api } from '../lib/api'
import { Check, Tag } from 'lucide-react'
import toast from 'react-hot-toast'

const STEPS = ['Shipping', 'Payment', 'Confirm']

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: user?.full_name || '', email: user?.email || '', phone: '', address: '', city: '', state: '', zip: '' })
  const [couponCode, setCouponCode] = useState('')
  const [coupon, setCoupon] = useState(null)
  const [checking, setChecking] = useState(false)
  const [placing, setPlacing] = useState(false)

  const ship = subtotal > 100 ? 0 : 9.99
  const discount = coupon?.discount || 0
  const tax = +((subtotal - discount) * 0.08).toFixed(2)
  const total = +(subtotal - discount + ship + tax).toFixed(2)

  const set = (k, v) => setForm(f => ({...f, [k]: v}))
  const inp = "w-full px-4 py-3 border border-ink-200 text-sm outline-none focus:border-ink-700 transition-colors text-ink-700 bg-white"

  const applyCoupon = async () => {
    if (!couponCode.trim()) return
    setChecking(true)
    try {
      const c = await api.validateCoupon(couponCode, subtotal)
      setCoupon(c); toast.success(`Coupon applied! −$${c.discount}`)
    } catch (e) { toast.error(e.message); setCoupon(null) }
    finally { setChecking(false) }
  }

  const placeOrder = async () => {
    setPlacing(true)
    try {
      const order = await api.createOrder({
        items: items.map(i => ({ product_id: i.product_id, quantity: i.quantity, price: i.price })),
        total_amount: total, discount_amount: discount, coupon_code: coupon?.code,
        shipping_address: form,
      })
      clearCart()
      toast.success('Order placed!')
      navigate(`/order-success/${order.id}`)
    } catch (e) { toast.error('Failed: ' + e.message) }
    finally { setPlacing(false) }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 fade-in">
      <h1 className="font-display text-4xl font-light text-ink-900 mb-10">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center gap-0 mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`flex items-center gap-2 ${step >= i ? 'text-ink-900' : 'text-ink-300'}`}>
              <div className={`w-7 h-7 flex items-center justify-center text-xs border transition-all ${step > i ? 'bg-gold-500 border-gold-500 text-ink-900' : step === i ? 'border-ink-900 text-ink-900 font-bold' : 'border-ink-200 text-ink-300'}`}>
                {step > i ? <Check size={12}/> : i+1}
              </div>
              <span className="hidden sm:block text-xs tracking-[0.12em] uppercase font-medium">{s}</span>
            </div>
            {i < 2 && <div className={`w-16 h-px mx-3 ${step > i ? 'bg-gold-500' : 'bg-ink-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          {step === 0 && (
            <div className="bg-white border border-ink-100 p-7">
              <h2 className="text-xs tracking-[0.18em] uppercase text-ink-600 font-medium mb-6">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                {[['Full Name','name'],['Email','email'],['Phone','phone']].map(([l,k]) => (
                  <div key={k} className={k === 'phone' ? '' : ''}>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">{l}</label>
                    <input className={inp} value={form[k]} onChange={e => set(k, e.target.value)} placeholder={l} />
                  </div>
                ))}
                <div className="col-span-2">
                  <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">Street Address</label>
                  <input className={inp} value={form.address} onChange={e => set('address', e.target.value)} placeholder="123 Main Street" />
                </div>
                {[['City','city'],['State','state'],['ZIP','zip']].map(([l,k]) => (
                  <div key={k}>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">{l}</label>
                    <input className={inp} value={form[k]} onChange={e => set(k, e.target.value)} placeholder={l} />
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(1)} className="mt-7 w-full btn-gold text-ink-900 py-4 text-xs tracking-[0.18em] uppercase font-medium">Continue to Payment</button>
            </div>
          )}

          {step === 1 && (
            <div className="bg-white border border-ink-100 p-7">
              <h2 className="text-xs tracking-[0.18em] uppercase text-ink-600 font-medium mb-6">Payment Details</h2>
              <div className="space-y-4 mb-5">
                {[['Card Number','1234 5678 9012 3456'],['Expiry','MM / YY'],['CVV','•••']].map(([l,ph]) => (
                  <div key={l}>
                    <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">{l}</label>
                    <input className={inp} placeholder={ph} />
                  </div>
                ))}
              </div>
              {/* Coupon */}
              <div className="border border-dashed border-ink-200 p-4 mb-5">
                <p className="text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-3 flex items-center gap-2"><Tag size={11}/> Coupon Code</p>
                <div className="flex gap-2">
                  <input className={inp + ' flex-1'} value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} placeholder="ENTER CODE" />
                  <button onClick={applyCoupon} disabled={checking} className="px-5 py-3 bg-ink-900 text-white text-xs tracking-wider uppercase hover:bg-ink-700 transition-colors disabled:opacity-60">Apply</button>
                </div>
                {coupon && <p className="text-green-700 text-xs mt-2 tracking-wider">✓ Applied — saving ${coupon.discount}</p>}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(0)} className="flex-1 border border-ink-200 py-3 text-xs tracking-[0.12em] uppercase text-ink-600 hover:border-ink-400 transition-colors">Back</button>
                <button onClick={() => setStep(2)} className="flex-1 btn-gold text-ink-900 py-3 text-xs tracking-[0.18em] uppercase font-medium">Review Order</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white border border-ink-100 p-7">
              <h2 className="text-xs tracking-[0.18em] uppercase text-ink-600 font-medium mb-6">Review Your Order</h2>
              <div className="space-y-4 mb-6">
                {items.map(i => (
                  <div key={i.product_id} className="flex gap-4 items-center">
                    <img src={i.image} alt="" className="w-16 h-16 object-cover bg-ink-100" />
                    <div className="flex-1"><p className="text-sm font-medium text-ink-800">{i.name}</p><p className="text-xs text-ink-400">Qty: {i.quantity}</p></div>
                    <span className="font-display text-lg font-light">${(i.price*i.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="bg-ink-50 p-4 mb-5 text-xs space-y-1.5">
                <div className="flex justify-between"><span className="text-ink-500 tracking-wider">Ship to</span><span className="font-medium">{form.city}, {form.state}</span></div>
                {coupon && <div className="flex justify-between text-green-700"><span>Discount ({coupon.code})</span><span>−${coupon.discount}</span></div>}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-ink-200 py-3 text-xs tracking-[0.12em] uppercase text-ink-600 hover:border-ink-400">Back</button>
                <button onClick={placeOrder} disabled={placing} className="flex-1 bg-ink-900 text-white py-3 text-xs tracking-[0.18em] uppercase hover:bg-ink-700 transition-colors disabled:opacity-70">
                  {placing ? 'Placing…' : `Place Order — $${total}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div>
          <div className="bg-ink-900 p-6 sticky top-28">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-gold-400 mb-5 font-medium">Order Summary</h3>
            {items.map(i => <div key={i.product_id} className="flex justify-between text-xs mb-2"><span className="text-ink-400 truncate max-w-[150px]">{i.name}</span><span className="text-white">${(i.price*i.quantity).toFixed(2)}</span></div>)}
            <div className="border-t border-ink-700 mt-4 pt-4 space-y-2 text-xs">
              {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>−${discount}</span></div>}
              <div className="flex justify-between"><span className="text-ink-400">Shipping</span><span className={ship===0?'text-gold-400':'text-white'}>{ship===0?'Free':'$'+ship}</span></div>
              <div className="flex justify-between"><span className="text-ink-400">Tax</span><span className="text-white">${tax}</span></div>
              <div className="flex justify-between font-medium text-sm border-t border-ink-700 pt-3 mt-2"><span className="text-white">Total</span><span className="font-display text-xl text-gold-400">${total}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
