import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type Role = 'super_admin' | 'stable_owner' | 'horse_owner' | 'staff' | 'trainer'

export interface User {
  id: string
  fullName: string
  email: string
  role: Role
  language: 'ar' | 'en'
  avatarUrl?: string
}

interface AuthContextValue {
  user: User | null
  loading: boolean
  language: 'ar' | 'en'
  setLanguage: (lang: 'ar' | 'en') => void
  login: (email: string, password: string) => Promise<void>
  loginAsDemo: (role: Role) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const DEMO_USERS: Record<Role, User> = {
  horse_owner: {
    id: 'demo-owner-1',
    fullName: 'فهد العتيبي',
    email: 'owner@marbat.demo',
    role: 'horse_owner',
    language: 'ar',
  },
  stable_owner: {
    id: 'demo-stable-1',
    fullName: 'نورة الشمري',
    email: 'stable@marbat.demo',
    role: 'stable_owner',
    language: 'ar',
  },
  staff: {
    id: 'demo-staff-1',
    fullName: 'خالد الدوسري',
    email: 'staff@marbat.demo',
    role: 'staff',
    language: 'ar',
  },
  trainer: {
    id: 'demo-trainer-1',
    fullName: 'سارة القحطاني',
    email: 'trainer@marbat.demo',
    role: 'trainer',
    language: 'ar',
  },
  super_admin: {
    id: 'demo-admin-1',
    fullName: 'مدير المنصة',
    email: 'admin@marbat.demo',
    role: 'super_admin',
    language: 'ar',
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [language, setLanguageState] = useState<'ar' | 'en'>('ar')

  useEffect(() => {
    const saved = localStorage.getItem('marbat_user')
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as User
        setUser(parsed)
        setLanguageState(parsed.language)
      } catch {
        localStorage.removeItem('marbat_user')
      }
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  const setLanguage = (lang: 'ar' | 'en') => {
    setLanguageState(lang)
    if (user) {
      const updated = { ...user, language: lang }
      setUser(updated)
      localStorage.setItem('marbat_user', JSON.stringify(updated))
    }
  }

  const login = async (email: string, _password: string) => {
    const found = Object.values(DEMO_USERS).find(u => u.email === email)
    if (found) {
      setUser(found)
      setLanguageState(found.language)
      localStorage.setItem('marbat_user', JSON.stringify(found))
      return
    }
    const generic: User = {
      id: 'user-' + Date.now(),
      fullName: email.split('@')[0],
      email,
      role: 'horse_owner',
      language: 'ar',
    }
    setUser(generic)
    localStorage.setItem('marbat_user', JSON.stringify(generic))
  }

  const loginAsDemo = (role: Role) => {
    const demo = DEMO_USERS[role]
    setUser(demo)
    setLanguageState(demo.language)
    localStorage.setItem('marbat_user', JSON.stringify(demo))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('marbat_user')
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, language, setLanguage, login, loginAsDemo, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
