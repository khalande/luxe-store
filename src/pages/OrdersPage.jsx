import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'
import { Package } from 'lucide-react'

const SC = { pending:'text-amber-700 bg-amber-50 border-amber-200', processing:'text-blue-700 bg-blue-50 border-blue-200', shipped:'text-brand-700 bg-brand-50 border-brand-200', delivered:'text-green-700 bg-green-50 border-green-200', cancelled:'text-red-700 bg-red-50 border-red-200' }

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => { api.getOrders().then(setOrders).catch(console.error).finally(() => setLoading(false)) }, [])

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 fade-in">
      <h1 className="font-display text-4xl font-light text-ink-900 mb-10">Order History</h1>
      {loading ? <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" /></div>
      : orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={48} className="text-ink-200 mx-auto mb-4" />
          <p className="font-display text-3xl font-light text-ink-400 mb-6">No orders yet</p>
          <Link to="/shop" className="btn-gold text-ink-900 text-xs tracking-[0.18em] uppercase px-10 py-4 font-medium inline-block">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(o => (
            <div key={o.id} className="bg-white border border-ink-100 p-5 hover:border-ink-200 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-mono text-sm font-bold text-gold-600 tracking-widest">{o.id?.slice(0,8).toUpperCase()}</p>
                  <p className="text-xs text-ink-400 tracking-wider mt-0.5">{new Date(o.created_at).toLocaleDateString('en-US', { year:'numeric',month:'long',day:'numeric' })}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] px-2.5 py-1 border font-medium uppercase tracking-wider ${SC[o.status]||''}`}>{o.status}</span>
                  <p className="font-display text-xl font-light mt-1">${o.total_amount?.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex gap-2 mb-4">
                {o.items?.slice(0,4).map(i => <img key={i.id} src={i.images?.[0]} alt="" className="w-12 h-12 object-cover bg-ink-100" />)}
                {o.items?.length > 4 && <div className="w-12 h-12 bg-ink-100 flex items-center justify-center text-xs text-ink-500">+{o.items.length-4}</div>}
              </div>
              <Link to={`/order-success/${o.id}`} className="text-xs tracking-[0.12em] uppercase text-gold-600 hover:text-gold-700 transition-colors">View Details →</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
