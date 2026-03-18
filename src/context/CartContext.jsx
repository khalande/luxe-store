import { createContext, useContext, useReducer, useEffect } from 'react'
const Ctx = createContext(null)
const KEY = 'luxe_cart'

function reducer(state, { type, ...a }) {
  switch (type) {
    case 'ADD': {
      const ex = state.find(i => i.product_id === a.product_id)
      if (ex) return state.map(i => i.product_id === a.product_id ? { ...i, quantity: i.quantity + (a.quantity||1) } : i)
      return [...state, { product_id: a.product_id, name: a.name, price: a.price, image: a.image, slug: a.slug, quantity: a.quantity||1 }]
    }
    case 'REMOVE': return state.filter(i => i.product_id !== a.product_id)
    case 'QTY': if (a.qty < 1) return state.filter(i => i.product_id !== a.product_id); return state.map(i => i.product_id === a.product_id ? { ...i, quantity: a.qty } : i)
    case 'CLEAR': return []
    default: return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], () => { try { return JSON.parse(localStorage.getItem(KEY)||'[]') } catch { return [] } })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])
  const addToCart = (p, qty = 1) => dispatch({ type:'ADD', product_id: p.id, name: p.name, price: p.price, image: p.images?.[0], slug: p.slug, quantity: qty })
  const removeFromCart = (product_id) => dispatch({ type:'REMOVE', product_id })
  const updateQty = (product_id, qty) => dispatch({ type:'QTY', product_id, qty })
  const clearCart = () => dispatch({ type:'CLEAR' })
  const subtotal = items.reduce((s,i) => s + i.price * i.quantity, 0)
  const count = items.reduce((s,i) => s + i.quantity, 0)
  return <Ctx.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, subtotal, count }}>{children}</Ctx.Provider>
}
export const useCart = () => useContext(Ctx)
