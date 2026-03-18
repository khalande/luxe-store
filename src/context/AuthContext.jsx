import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { api } from '../lib/api'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('luxe_token')
    if (!token) { setLoading(false); return }
    try { setUser(await api.getMe()) } catch { localStorage.removeItem('luxe_token') }
    setLoading(false)
  }, [])

  useEffect(() => { loadUser() }, [loadUser])

  const signIn = async (creds) => {
    const { user, token } = await api.login(creds)
    localStorage.setItem('luxe_token', token)
    setUser(user)
    return user
  }
  const signUp = async (creds) => {
    const { user, token } = await api.register(creds)
    localStorage.setItem('luxe_token', token)
    setUser(user)
    return user
  }
  const signOut = () => {
    localStorage.removeItem('luxe_token')
    setUser(null)
  }
  const updateProfile = async (data) => {
    const updated = await api.updateMe(data)
    setUser(updated)
    return updated
  }

  const isAdmin = user?.role === 'admin'

  return <Ctx.Provider value={{ user, loading, signIn, signUp, signOut, isAdmin, updateProfile }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
