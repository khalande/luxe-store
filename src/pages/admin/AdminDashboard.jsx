import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { TrendingUp, ShoppingBag, Users, Package, AlertTriangle } from 'lucide-react'

const SC = { pending:'text-amber-700 bg-amber-50',processing:'text-blue-700 bg-blue-50',shipped:'text-indigo-700 bg-indigo-50',delivered:'text-green-700 bg-green-50',cancelled:'text-red-700 bg-red-50' }

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  useEffect(() => { api.getAdminStats().then(setStats).catch(console.error) }, [])
  if (!stats) return <div className="flex items-center justify-center h-screen"><div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin"/></div>

  const cards = [
    { label:'Revenue', value:`$${stats.revenue?.toLocaleString()}`, icon:TrendingUp, bg:'bg-green-50', fg:'text-green-600' },
    { label:'Orders', value:stats.orders, icon:ShoppingBag, bg:'bg-blue-50', fg:'text-blue-600' },
    { label:'Customers', value:stats.customers, icon:Users, bg:'bg-amber-50', fg:'text-amber-600' },
    { label:'Products', value:stats.products, icon:Package, bg:'bg-brand-50', fg:'text-brand-600' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-[9px] tracking-[0.2em] uppercase text-gold-500 font-medium mb-1">Overview</p>
        <h1 className="font-display text-3xl font-light text-ink-900">Dashboard</h1>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {cards.map(({ label, value, icon: Icon, bg, fg }) => (
          <div key={label} className="bg-white border border-ink-100 p-6">
            <div className={`w-10 h-10 ${bg} flex items-center justify-center mb-4`}><Icon size={18} className={fg} /></div>
            <div className="font-display text-3xl font-light text-ink-900">{value}</div>
            <div className="text-[10px] tracking-[0.15em] uppercase text-ink-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-ink-100 p-6">
          <h2 className="text-[10px] tracking-[0.18em] uppercase text-ink-500 font-medium mb-5">Recent Orders</h2>
          <div className="space-y-3">
            {stats.recentOrders?.map(o => (
              <div key={o.id} className="flex items-center justify-between py-2.5 border-b border-ink-50 last:border-0">
                <div>
                  <p className="font-mono text-xs font-bold text-gold-600">{o.id?.slice(0,8).toUpperCase()}</p>
                  <p className="text-xs text-ink-400">{o.full_name || o.email || 'Customer'}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-base font-light">${o.total_amount?.toFixed(2)}</p>
                  <span className={`text-[9px] px-2 py-0.5 font-medium uppercase tracking-wider ${SC[o.status]||''}`}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-ink-100 p-6">
          <h2 className="text-[10px] tracking-[0.18em] uppercase text-ink-500 font-medium mb-5 flex items-center gap-2">
            <AlertTriangle size={13} className="text-amber-500" /> Low Stock Alert
          </h2>
          {!stats.lowStock?.length ? (
            <p className="text-ink-400 text-sm">All products well-stocked ✓</p>
          ) : stats.lowStock.map(p => (
            <div key={p.id} className="flex justify-between items-center py-2.5 border-b border-ink-50 last:border-0">
              <span className="text-sm text-ink-700">{p.name}</span>
              <span className="text-[10px] px-2 py-1 bg-red-50 text-red-600 border border-red-100 font-bold">{p.stock_quantity} left</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
