import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../lib/api'
import { Check, Truck, Package } from 'lucide-react'

const STATUS_STEPS = ['pending','processing','shipped','delivered']
const STATUS_LABELS = { pending:'Order Placed',processing:'Processing',shipped:'Shipped',delivered:'Delivered' }

export default function OrderSuccessPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)

  useEffect(() => { api.getOrder(id).then(setOrder).catch(console.error) }, [id])

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 fade-in">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-green-100 flex items-center justify-center mx-auto mb-6">
          <Check size={28} className="text-green-600" />
        </div>
        <h1 className="font-display text-4xl font-light text-ink-900 mb-2">Order Confirmed</h1>
        <p className="text-ink-400 mb-3">Thank you for your purchase</p>
        <p className="font-mono text-sm text-gold-600 font-bold tracking-widest">{id?.slice(0,8).toUpperCase()}</p>
      </div>

      {/* Tracking */}
      {order && (
        <div className="bg-white border border-ink-100 p-6 mb-5">
          <h2 className="text-[10px] tracking-[0.2em] uppercase text-ink-500 font-medium mb-6">Order Status</h2>
          <div className="flex items-center">
            {STATUS_STEPS.map((s, i) => {
              const idx = STATUS_STEPS.indexOf(order.status)
              const done = i <= idx
              return (
                <div key={s} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 flex items-center justify-center text-xs border-2 ${done ? 'bg-gold-500 border-gold-500 text-ink-900' : 'border-ink-200 text-ink-300'}`}>
                      {done ? <Check size={13}/> : i+1}
                    </div>
                    <span className={`text-[9px] tracking-wider uppercase mt-2 text-center ${done ? 'text-gold-600 font-medium' : 'text-ink-300'}`}>{STATUS_LABELS[s]}</span>
                  </div>
                  {i < STATUS_STEPS.length - 1 && <div className={`flex-1 h-px mx-2 mb-5 ${done && i < idx ? 'bg-gold-400' : 'bg-ink-200'}`} />}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {order?.items && (
        <div className="bg-white border border-ink-100 p-6 mb-5">
          <h2 className="text-[10px] tracking-[0.2em] uppercase text-ink-500 font-medium mb-5">Items</h2>
          <div className="space-y-4">
            {order.items.map(item => (
              <div key={item.id} className="flex gap-3 items-center">
                <img src={item.images?.[0]} alt="" className="w-14 h-14 object-cover bg-ink-100" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink-800">{item.name}</p>
                  <p className="text-xs text-ink-400">Qty: {item.quantity} × ${item.unit_price}</p>
                </div>
                <span className="font-display text-base font-light">${(item.quantity * item.unit_price).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-ink-100 pt-4 flex justify-between font-medium">
              <span className="text-ink-600">Total Paid</span>
              <span className="font-display text-xl text-gold-600">${order.total_amount?.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-ink-50 border border-ink-100 p-5 mb-8">
        {[[Truck,'Estimated delivery in 3–5 business days'],[Package,'Tracking information sent to your email']].map(([Icon,t]) => (
          <div key={t} className="flex items-center gap-3 text-xs text-ink-600 mb-2 last:mb-0 tracking-wider">
            <Icon size={14} className="text-gold-500 flex-shrink-0" />{t}
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <Link to="/shop" className="flex-1 text-center btn-gold text-ink-900 py-4 text-xs tracking-[0.18em] uppercase font-medium">Continue Shopping</Link>
        <Link to="/orders" className="flex-1 text-center border border-ink-200 text-ink-700 py-4 text-xs tracking-[0.18em] uppercase hover:border-ink-400 transition-colors">My Orders</Link>
      </div>
    </div>
  )
}
