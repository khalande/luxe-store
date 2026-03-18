import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ShoppingCart, Heart, Search, User, Menu, X, LayoutDashboard } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function Navbar() {
  const { count } = useCart()
  const { user, isAdmin, signOut } = useAuth()
  const [scrolled, setScrolled] = useState(false)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) { navigate(`/shop?search=${encodeURIComponent(search)}`); setSearch('') }
  }

  const handleSignOut = () => { signOut(); toast.success('Au revoir'); navigate('/') }

  const links = [['/', 'Home'], ['/shop', 'Collection'], ['/about', 'Maison']]
  const active = (to) => location.pathname === to

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-ink-900/98 backdrop-blur shadow-lg shadow-ink-900/20' : 'bg-transparent'}`}>
      {/* Top bar */}
      <div className="text-center py-1.5 text-xs tracking-[0.15em] uppercase text-ink-400 bg-ink-900 border-b border-ink-800">
        Free shipping on orders over $100 — Use code <span className="text-gold-400 font-medium">WELCOME10</span>
      </div>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="hidden md:flex items-center gap-8">
          {links.map(([to, label]) => (
            <Link key={to} to={to}
              className={`text-xs tracking-[0.12em] uppercase transition-all relative group ${active(to) ? 'text-gold-400' : 'text-ink-200 hover:text-white'}`}>
              {label}
              <span className={`absolute -bottom-0.5 left-0 h-px bg-gold-400 transition-all duration-300 ${active(to) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </Link>
          ))}
        </div>

        <Link to="/" className="font-display text-3xl tracking-[0.08em] font-light text-white absolute left-1/2 -translate-x-1/2">
          LU<span className="text-gold-400">XE</span>
        </Link>

        <div className="flex items-center gap-1 ml-auto">
          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-sm border border-ink-700 focus-within:border-gold-500 transition-colors">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…"
              className="bg-transparent text-xs text-ink-200 placeholder-ink-500 outline-none w-24 tracking-wider" />
            <Search size={12} className="text-ink-500 cursor-pointer" />
          </form>
          <Link to="/wishlist" className="p-2 text-ink-300 hover:text-gold-400 transition-colors"><Heart size={18} /></Link>
          <Link to="/cart" className="relative p-2 text-ink-300 hover:text-gold-400 transition-colors">
            <ShoppingCart size={18} />
            {count > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold-500 text-ink-900 text-[9px] font-bold rounded-full flex items-center justify-center">{count}</span>}
          </Link>
          <div className="relative">
            {user ? (
              <>
                <button onClick={() => setDropOpen(!dropOpen)} className="p-2 text-ink-300 hover:text-gold-400 transition-colors"><User size={18} /></button>
                {dropOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-ink-900 border border-ink-700 shadow-xl py-1 z-50">
                    <div className="px-4 py-3 border-b border-ink-800">
                      <p className="text-xs text-ink-200 font-medium truncate">{user.full_name || user.email}</p>
                      <p className="text-xs text-ink-500 truncate">{user.email}</p>
                    </div>
                    {[[['/account','Account'],['/orders','My Orders']]].flat().map(([to, label]) => (
                      <Link key={to} to={to} onClick={() => setDropOpen(false)} className="block px-4 py-2.5 text-xs text-ink-300 hover:text-white hover:bg-ink-800 transition-colors tracking-wider uppercase">{label}</Link>
                    ))}
                    {isAdmin && <Link to="/admin" onClick={() => setDropOpen(false)} className="flex items-center gap-2 px-4 py-2.5 text-xs text-gold-400 hover:bg-ink-800 tracking-wider uppercase"><LayoutDashboard size={12}/> Admin</Link>}
                    <button onClick={handleSignOut} className="w-full text-left px-4 py-2.5 text-xs text-ink-400 hover:text-red-400 hover:bg-ink-800 border-t border-ink-800 mt-1 tracking-wider uppercase">Sign Out</button>
                  </div>
                )}
              </>
            ) : (
              <Link to="/auth" className="text-xs tracking-[0.12em] uppercase text-ink-300 hover:text-gold-400 transition-colors p-2"><User size={18} /></Link>
            )}
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-ink-300">{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-ink-900 border-t border-ink-800 px-6 py-4 space-y-3">
          {links.map(([to, label]) => <Link key={to} to={to} onClick={() => setMenuOpen(false)} className="block text-xs tracking-[0.12em] uppercase text-ink-300 hover:text-gold-400">{label}</Link>)}
        </div>
      )}
    </nav>
  )
}
