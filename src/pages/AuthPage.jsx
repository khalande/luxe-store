import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AuthPage() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', full_name: '' })
  const [loading, setLoading] = useState(false)
  const [show, setShow] = useState(false)
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'
  const set = (k, v) => setForm(f => ({...f,[k]:v}))
  const inp = "w-full px-4 py-3 border border-ink-200 text-sm outline-none focus:border-ink-700 transition-colors text-ink-700 bg-white"

  const submit = async (e) => {
    e.preventDefault(); setLoading(true)
    try {
      if (mode === 'login') { await signIn({ email: form.email, password: form.password }); toast.success('Welcome back') }
      else { await signUp({ email: form.email, password: form.password, full_name: form.full_name }); toast.success('Account created') }
      navigate(redirect)
    } catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-[90vh] flex items-stretch fade-in">
      {/* Left panel */}
      <div className="hidden lg:flex w-1/2 bg-ink-900 flex-col items-center justify-center p-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&q=70" alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/50 to-ink-900/80" />
        </div>
        <div className="relative text-center">
          <div className="font-display text-6xl tracking-widest text-white mb-6">LU<span className="text-gold-400">XE</span></div>
          <p className="text-ink-400 text-sm leading-relaxed max-w-xs">Access exclusive collections and a personalized shopping experience curated for you.</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-8 py-16 bg-ink-50">
        <div className="w-full max-w-sm">
          <Link to="/" className="lg:hidden font-display text-3xl tracking-widest text-ink-900 block mb-10 text-center">LU<span className="text-gold-500">XE</span></Link>
          <h2 className="font-display text-3xl font-light text-ink-900 mb-2">{mode === 'login' ? 'Welcome back' : 'Create account'}</h2>
          <p className="text-ink-400 text-xs tracking-wider mb-8">{mode === 'login' ? 'Sign in to continue' : 'Join the maison'}</p>

          <form onSubmit={submit} className="space-y-4 bg-white border border-ink-100 p-7">
            {mode === 'register' && (
              <div>
                <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">Full Name</label>
                <input className={inp} type="text" value={form.full_name} onChange={e => set('full_name', e.target.value)} placeholder="Your name" />
              </div>
            )}
            <div>
              <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">Email</label>
              <input className={inp} type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" required />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.15em] uppercase text-ink-500 mb-2">Password</label>
              <div className="relative">
                <input className={inp + ' pr-10'} type={show ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" required minLength={6} />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400"><EyeOff size={15}/></button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full btn-gold text-ink-900 py-4 text-xs tracking-[0.18em] uppercase font-medium mt-2 disabled:opacity-60">
              {loading ? (mode==='login'?'Signing in…':'Creating…') : (mode==='login'?'Sign In':'Create Account')}
            </button>
          </form>

          <div className="text-center mt-5">
            <p className="text-xs text-ink-500">
              {mode==='login'?'No account? ':'Have an account? '}
              <button onClick={() => setMode(mode==='login'?'register':'login')} className="text-gold-600 hover:text-gold-700 font-medium">
                {mode==='login'?'Register':'Sign in'}
              </button>
            </p>
            {mode==='login' && <p className="text-[10px] text-ink-400 mt-3 tracking-wider">Admin: admin@luxe.store / admin123</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
