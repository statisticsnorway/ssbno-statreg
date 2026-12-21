import { createContext, use, useEffect, useState, useMemo, type ReactNode } from 'react'
import { type AuthResponse } from '@ssbno-statreg/shared'
import client from '../api'

type AuthContextValue = {
  auth: AuthResponse | undefined
  loading: boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

async function fetchAuthState(): Promise<AuthResponse | undefined> {
  const { data, error } = await client.GET('/auth/authenticate')

  if (error) {
    console.log(error)
    return
  }

  return data
}

export function AuthProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [auth, setAuth] = useState<AuthResponse>()
  const [loading, setLoading] = useState(true)

  const authContextProps = useMemo(() => ({ auth, loading }), [auth, loading])

  useEffect(() => {
    let active = true
    // Back/forward navigation can restore a page with the previous mode and API client.
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener('pageshow', onPageShow)

    fetchAuthState()
      .then((data) => {
        if (active) setAuth(data)
      })
      .catch(console.error)
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
      window.removeEventListener('pageshow', onPageShow)
    }
  }, [])

  return <AuthContext value={authContextProps}>{children}</AuthContext>
}

export function useAuth(): AuthContextValue {
  const context = use(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
