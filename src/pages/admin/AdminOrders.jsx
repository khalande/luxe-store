import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import toast from 'react-hot-toast'

const SC = { pending:'border-amber-200 bg-amber-50 text-amber-700', processing:'border-blue-200 bg-blue-50 text-blue-700', shipped:'border-indigo-200 bg-indigo-50 text-indigo-700', delivered:'border-green-200 bg-green-50 text-green-700', cancelled:'border-red-200 bg-red-50 text-red-700' }
const STATUSES = ['pending','processing','shipped','delivered','cancelled']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => { api.getAdminOrders().then(setOrders).catch(console.error) }, [])

  const updateStatus = async (id, status) => {
    await api.updateOrderStatus(id, status)
    setOrders(o => o.map(x => x.id === id ? {...x, status} : x))
    toast.success('Status updated')
  }

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter)

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-[9px] tracking-[0.2em] uppercase text-gold-500 font-medium mb-1">Management</p>
        <h1 className="font-display text-3xl font-light text-ink-900">Orders <span className="text-ink-400 text-xl">({orders.length})</span></h1>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        {['all', ...STATUSES].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 text-[9px] tracking-[0.18em] uppercase border transition-all ${filter === s ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-500 border-ink-200 hover:border-ink-400'}`}>
            {s === 'all' ? `All (${orders.length})` : `${s} (${orders.filter(o=>o.status===s).length})`}
          </button>
        ))}
      </div>

      <div className="bg-white border border-ink-100 overflow-auto">
        <table className="w-full">
          <thead className="border-b border-ink-100">
            <tr>{['Order','Customer','Date','Items','Total','Status','Update'].map(h => <th key={h} className="px-4 py-3.5 text-left text-[9px] tracking-[0.18em] uppercase text-ink-400 font-medium whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {filtered.map(o => (
              <tr key={o.id} className="hover:bg-ink-50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs font-bold text-gold-600">{o.id?.slice(0,8).toUpperCase()}</td>
                <td className="px-4 py-3"><p className="text-sm text-ink-800">{o.full_name || 'Customer'}</p><p className="text-xs text-ink-400">{o.email}</p></td>
                <td className="px-4 py-3 text-xs text-ink-500">{new Date(o.created_at).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-xs text-ink-600">{o.total_items} items</td>
                <td className="px-4 py-3"><span className="font-display text-base font-light">${o.total_amount?.toFixed(2)}</span></td>
                <td className="px-4 py-3"><span className={`text-[9px] px-2 py-1 border tracking-[0.12em] uppercase font-medium ${SC[o.status]||''}`}>{o.status}</span></td>
                <td className="px-4 py-3">
                  <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)}
                    className="text-[10px] border border-ink-200 py-1.5 px-2 outline-none focus:border-ink-500 cursor-pointer bg-white tracking-wider">
                    {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
