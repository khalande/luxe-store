import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function AccountPage() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({ full_name: user?.full_name || '', phone: user?.phone || '' })
  const [loading, setLoading] = useState(false)
  const inp = "w-full px-4 py-3 border border-ink-200 text-sm outline-none focus:border-ink-700 transition-colors text-ink-700"

  const save = async (e) => {
    e.preventDefault(); setLoading(true)
    try { await updateProfile(form); toast.success('Profile updated') }
    catch { toast.error('Update failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-10 fade-in">
      <h1 className="font-display text-4xl font-light text-ink-900 mb-10">My Account</h1>
      <div className="flex items-center gap-5 mb-8 p-6 bg-white border border-ink-100">
        <div className="w-14 h-14 bg-ink-900 text-gold-400 flex items-center justify-center font-display text-2xl font-light">
          {user?.full_name?.[0] || user?.email?.[0]?.toUpperCase()}
        </div>
        <div>
          <p className="font-display text-xl font-light text-ink-900">{user?.full_name || 'Customer'}</p>
          <p className="text-xs text-ink-400 tracking-wider">{user?.email}</p>
          <span className="text-[10px] tracking-[0.15em] uppercase text-gold-600 font-medium">{user?.role || 'Customer'}</span>
        </div>
      </div>
      <form onSubmit={save} className="bg-white border border-ink-100 p-7 space-y-4">
        {[['Full Name','full_name','text'],['Phone','phone','tel']].map(([l,k,t]) => (
          <div key={k}>
            <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">{l}</label>
            <input className={inp} type={t} value={form[k]} onChange={e => setForm(f=>({...f,[k]:e.target.value}))} placeholder={l} />
          </div>
        ))}
        <div>
          <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">Email</label>
          <input className={inp + ' bg-ink-50 cursor-not-allowed'} value={user?.email} disabled />
        </div>
        <button type="submit" disabled={loading} className="w-full btn-gold text-ink-900 py-4 text-xs tracking-[0.18em] uppercase font-medium disabled:opacity-60">
          {loading ? 'Saving…' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
