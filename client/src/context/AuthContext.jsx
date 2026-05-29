import { createContext, useContext, useState, useEffect } from 'react'
import { auth as authAPI } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const cached = localStorage.getItem('user')
    if (token && cached) {
      try { setUser(JSON.parse(cached)) } catch {}
      authAPI.getProfile()
        .then(r => { setUser(r.data.user); localStorage.setItem('user', JSON.stringify(r.data.user)) })
        .catch(() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null) })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const r = await authAPI.login({ email, password })
    localStorage.setItem('token', r.data.token)
    localStorage.setItem('user', JSON.stringify(r.data.user))
    setUser(r.data.user)
    return r.data
  }

  const signup = async (name, email, password) => {
    const r = await authAPI.signup({ name, email, password })
    localStorage.setItem('token', r.data.token)
    localStorage.setItem('user', JSON.stringify(r.data.user))
    setUser(r.data.user)
    return r.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const updateUser = (u) => {
    setUser(u)
    localStorage.setItem('user', JSON.stringify(u))
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, setUser: updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
