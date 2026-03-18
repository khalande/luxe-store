import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { Plus, Edit, Trash2, X } from 'lucide-react'
import toast from 'react-hot-toast'

const EMPTY = { name:'',slug:'',category:'electronics',price:'',compare_at_price:'',description:'',stock_quantity:'',badge:'',is_featured:false,is_active:true,features:[],images:[] }

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = () => api.getProducts({ sort: 'newest' }).then(setProducts).catch(console.error)
  useEffect(() => { load() }, [])

  const openEdit = (p) => { setForm({ ...p, images: p.images||[], features: p.features||[] }); setModal(p) }
  const set = (k, v) => setForm(f => ({...f,[k]:v}))
  const inp = "w-full px-3 py-2 border border-ink-200 text-sm outline-none focus:border-ink-700 transition-colors"

  const save = async () => {
    setSaving(true)
    try {
      const data = { ...form, price: +form.price, compare_at_price: +form.compare_at_price || null, stock_quantity: +form.stock_quantity }
      if (modal === 'create') await api.createProduct(data)
      else await api.updateProduct(form.id, data)
      toast.success(modal === 'create' ? 'Product created' : 'Updated')
      setModal(null); load()
    } catch (e) { toast.error(e.message) }
    finally { setSaving(false) }
  }

  const del = async (id) => {
    if (!confirm('Delete this product?')) return
    await api.deleteProduct(id); toast.success('Deleted'); load()
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[9px] tracking-[0.2em] uppercase text-gold-500 font-medium mb-1">Inventory</p>
          <h1 className="font-display text-3xl font-light text-ink-900">Products <span className="text-ink-400 text-xl">({products.length})</span></h1>
        </div>
        <button onClick={() => { setForm(EMPTY); setModal('create') }}
          className="flex items-center gap-2 bg-ink-900 text-white text-xs tracking-[0.12em] uppercase px-5 py-3 hover:bg-ink-700 transition-colors">
          <Plus size={14} /> New Product
        </button>
      </div>

      <div className="bg-white border border-ink-100 overflow-auto">
        <table className="w-full">
          <thead className="border-b border-ink-100">
            <tr>{['Product','Category','Price','Stock','Status',''].map(h => <th key={h} className="px-4 py-3.5 text-left text-[9px] tracking-[0.18em] uppercase text-ink-400 font-medium whitespace-nowrap">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-ink-50 transition-colors group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.images?.[0]} alt="" className="w-10 h-10 object-cover bg-ink-100 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-ink-800 font-medium max-w-[160px] truncate">{p.name}</p>
                      {p.badge && <span className="text-[9px] tracking-wider uppercase text-gold-600">{p.badge}</span>}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-ink-500 capitalize tracking-wider">{p.category}</td>
                <td className="px-4 py-3"><span className="font-display text-base font-light">${p.price}</span>{p.compare_at_price && <span className="text-xs text-ink-400 line-through ml-1">${p.compare_at_price}</span>}</td>
                <td className="px-4 py-3 text-sm"><span className={p.stock_quantity < 10 ? 'text-red-500 font-medium' : 'text-ink-700'}>{p.stock_quantity}</span></td>
                <td className="px-4 py-3"><span className={`text-[9px] px-2 py-1 border tracking-[0.12em] uppercase font-medium ${p.is_active ? 'border-green-200 bg-green-50 text-green-700' : 'border-ink-200 bg-ink-50 text-ink-500'}`}>{p.is_active ? 'Active' : 'Hidden'}</span></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(p)} className="p-1.5 hover:bg-blue-50 hover:text-blue-500 transition-colors text-ink-400"><Edit size={14}/></button>
                    <button onClick={() => del(p.id)} className="p-1.5 hover:bg-red-50 hover:text-red-500 transition-colors text-ink-400"><Trash2 size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal !== null && (
        <div className="fixed inset-0 bg-ink-900/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-ink-100">
              <h2 className="text-[10px] tracking-[0.2em] uppercase font-medium text-ink-700">{modal === 'create' ? 'New Product' : 'Edit Product'}</h2>
              <button onClick={() => setModal(null)} className="text-ink-400 hover:text-ink-900"><X size={18}/></button>
            </div>
            <div className="p-6 space-y-4">
              {[['Name','name'],['Slug','slug'],['Price','price'],['Compare Price','compare_at_price'],['Stock','stock_quantity'],['Badge','badge']].map(([l,k]) => (
                <div key={k}>
                  <label className="block text-[9px] tracking-[0.18em] uppercase text-ink-400 mb-1.5">{l}</label>
                  <input className={inp} value={form[k]||''} onChange={e => set(k, e.target.value)} />
                </div>
              ))}
              <div>
                <label className="block text-[9px] tracking-[0.18em] uppercase text-ink-400 mb-1.5">Category</label>
                <select className={inp} value={form.category} onChange={e => set('category', e.target.value)}>
                  {['electronics','fashion','beauty','home','sports'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[9px] tracking-[0.18em] uppercase text-ink-400 mb-1.5">Description</label>
                <textarea className={inp} rows={3} value={form.description||''} onChange={e => set('description', e.target.value)} />
              </div>
              <div>
                <label className="block text-[9px] tracking-[0.18em] uppercase text-ink-400 mb-1.5">Images (one URL per line)</label>
                <textarea className={inp} rows={3} value={form.images?.join('\n')||''} onChange={e => set('images', e.target.value.split('\n').filter(Boolean))} />
              </div>
              <div>
                <label className="block text-[9px] tracking-[0.18em] uppercase text-ink-400 mb-1.5">Features (one per line)</label>
                <textarea className={inp} rows={3} value={form.features?.join('\n')||''} onChange={e => set('features', e.target.value.split('\n').filter(Boolean))} />
              </div>
              <div className="flex gap-5">
                <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" checked={!!form.is_featured} onChange={e => set('is_featured', e.target.checked)} className="accent-gold-500" /> Featured</label>
                <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="checkbox" checked={!!form.is_active} onChange={e => set('is_active', e.target.checked)} className="accent-gold-500" /> Active</label>
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setModal(null)} className="flex-1 border border-ink-200 py-3 text-xs tracking-[0.12em] uppercase text-ink-600 hover:border-ink-400 transition-colors">Cancel</button>
              <button onClick={save} disabled={saving} className="flex-1 bg-ink-900 text-white py-3 text-xs tracking-[0.12em] uppercase hover:bg-ink-700 transition-colors disabled:opacity-60">
                {saving ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
