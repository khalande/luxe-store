export default function AboutPage() {
  return (
    <div className="fade-in">
      <div className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-ink-900">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=70" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="relative text-center px-6">
          <p className="text-[9px] tracking-[0.3em] uppercase text-gold-400 mb-6">The House of LUXE</p>
          <h1 className="font-display text-6xl font-light text-white">Our Maison</h1>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=700&q=70" alt="" className="w-full aspect-[4/3] object-cover" />
          <div>
            <p className="text-[9px] tracking-[0.25em] uppercase text-gold-500 mb-4">Our Story</p>
            <h2 className="font-display text-4xl font-light text-ink-900 mb-5">Founded on the Belief That Quality Endures</h2>
            <p className="text-ink-500 leading-relaxed text-sm">LUXE was founded by a team of passionate designers and product connoisseurs who grew tired of compromising on quality. We travel the world to find products that meet our exacting standards of craftsmanship, design, and longevity.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[['Mission','Make exceptional goods accessible to those who value quality over quantity.'],['Vision','A world where every purchase is intentional, sustainable, and enduring.'],['Values','Transparency, craftsmanship, and unwavering commitment to the customer.']].map(([t,d]) => (
            <div key={t} className="border border-ink-100 p-8 text-center">
              <h3 className="font-display text-2xl font-light text-ink-900 mb-3">{t}</h3>
              <p className="text-ink-500 text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
