import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-2xl tracking-widest text-white mb-4">LU<span className="text-gold-400">XE</span></div>
            <p className="text-sm leading-relaxed text-ink-500">Maison de qualité. Premium goods curated for those who value craftsmanship above all else.</p>
          </div>
          {[['Collection',[['Electronics','/shop?category=electronics'],['Fashion','/shop?category=fashion'],['Beauty','/shop?category=beauty'],['Home','/shop?category=home']]],
            ['Maison',[['Our Story','/about'],['Atelier','#'],['Press','#'],['Careers','#']]],
            ['Service',[['FAQ','#'],['Shipping','#'],['Returns','#'],['Contact','#']]]].map(([t,links]) => (
            <div key={t}>
              <h4 className="text-[10px] tracking-[0.18em] uppercase text-gold-500 mb-4 font-medium">{t}</h4>
              <ul className="space-y-2.5">
                {links.map(([l,to]) => <li key={l}><Link to={to} className="text-sm text-ink-500 hover:text-ink-200 transition-colors">{l}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-ink-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs tracking-wider text-ink-600">© 2024 LUXE. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-ink-600">
            <a href="#" className="hover:text-ink-300 transition-colors tracking-wider">Privacy</a>
            <a href="#" className="hover:text-ink-300 transition-colors tracking-wider">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
