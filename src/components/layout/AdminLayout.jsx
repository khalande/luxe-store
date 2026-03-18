import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingBag, Users, ArrowLeft, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const nav = [
  { to:'/admin', label:'Dashboard', icon:LayoutDashboard, exact:true },
  { to:'/admin/products', label:'Products', icon:Package },
  { to:'/admin/orders', label:'Orders', icon:ShoppingBag },
  { to:'/admin/customers', label:'Customers', icon:Users },
]
export default function AdminLayout() {
  const { signOut } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isActive = (to, exact) => exact ? pathname === to : pathname.startsWith(to) && to !== '/admin' || (to === '/admin' && pathname === '/admin')

  return (
    <div className="flex min-h-screen bg-ink-50">
      <aside className="w-56 bg-ink-900 flex flex-col border-r border-ink-800 fixed inset-y-0 z-40">
        <div className="px-6 py-5 border-b border-ink-800">
          <div className="font-display text-xl tracking-widest text-white">LU<span className="text-gold-400">XE</span></div>
          <p className="text-[10px] tracking-[0.18em] uppercase text-ink-500 mt-0.5">Administration</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {nav.map(({ to, label, icon: Icon, exact }) => (
            <Link key={to} to={to}
              className={`flex items-center gap-3 px-3 py-2.5 text-xs tracking-[0.1em] uppercase transition-all ${isActive(to, exact) ? 'bg-gold-500/10 text-gold-400 border-r-2 border-gold-500' : 'text-ink-400 hover:bg-ink-800 hover:text-white'}`}>
              <Icon size={15} />{label}
            </Link>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-ink-800 space-y-0.5">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 text-xs tracking-[0.1em] uppercase text-ink-500 hover:bg-ink-800 hover:text-white transition-all"><ArrowLeft size={15}/> Store</Link>
          <button onClick={() => { signOut(); toast.success('Signed out'); navigate('/') }} className="w-full flex items-center gap-3 px-3 py-2.5 text-xs tracking-[0.1em] uppercase text-ink-500 hover:bg-red-950 hover:text-red-400 transition-all"><LogOut size={15}/> Sign Out</button>
        </div>
      </aside>
      <main className="flex-1 ml-56 min-h-screen overflow-auto bg-ink-50"><Outlet /></main>
    </div>
  )
}
