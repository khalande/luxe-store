import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  useEffect(() => { api.getAdminCustomers().then(setCustomers).catch(console.error) }, [])

  return (
    <div className="p-8">
      <div className="mb-8">
        <p className="text-[9px] tracking-[0.2em] uppercase text-gold-500 font-medium mb-1">Members</p>
        <h1 className="font-display text-3xl font-light text-ink-900">Customers <span className="text-ink-400 text-xl">({customers.length})</span></h1>
      </div>
      <div className="bg-white border border-ink-100 overflow-auto">
        <table className="w-full">
          <thead className="border-b border-ink-100">
            <tr>{['Member','Role','Orders','Total Spent','Joined'].map(h => <th key={h} className="px-4 py-3.5 text-left text-[9px] tracking-[0.18em] uppercase text-ink-400 font-medium whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {customers.map(c => (
              <tr key={c.id} className="hover:bg-ink-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-ink-900 text-gold-400 flex items-center justify-center font-display font-light text-sm flex-shrink-0">
                      {c.full_name?.[0] || c.email?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm text-ink-800 font-medium">{c.full_name || 'No name'}</p>
                      <p className="text-xs text-ink-400">{c.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3"><span className={`text-[9px] px-2 py-1 border tracking-[0.12em] uppercase font-medium ${c.role==='admin'?'border-gold-300 bg-gold-50 text-gold-700':'border-ink-200 bg-ink-50 text-ink-500'}`}>{c.role||'customer'}</span></td>
                <td className="px-4 py-3 text-sm text-ink-700 font-medium">{c.order_count||0}</td>
                <td className="px-4 py-3"><span className="font-display text-base font-light">${c.total_spent||'0.00'}</span></td>
                <td className="px-4 py-3 text-xs text-ink-500">{new Date(c.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
