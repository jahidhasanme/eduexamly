'use client'

import { AuthProvider } from '@/context/auth-context'
import { ThemeProvider } from '@/context/theme-context'
import Navigation from './navigation'
import { usePathname } from 'next/navigation'

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isDashboard = pathname?.startsWith('/dashboard')
  const isNotFound = pathname === '/_not-found'

  return (
    <ThemeProvider>
      <AuthProvider>
        {!isDashboard && !isNotFound && <Navigation />}
        <main>{children}</main>
      </AuthProvider>
    </ThemeProvider>
  )
}
