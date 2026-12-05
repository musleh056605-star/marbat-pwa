import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LoginPage } from './pages/LoginPage'
import { OwnerHomePage } from './pages/OwnerHomePage'
import { StableDashboardPage } from './pages/StableDashboardPage'
import { AccountPage } from './pages/AccountPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { OwnerLayout } from './layouts/OwnerLayout'
import { StableLayout } from './layouts/StableLayout'

function ProtectedRoutes() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-background">
        <div className="w-10 h-10 rounded-full border-2 border-gold border-t-transparent animate-spin" />
      </div>
    )
  }

  if (!user) {
    return <LoginPage />
  }

  if (user.role === 'stable_owner') {
    return (
      <Routes>
        <Route element={<StableLayout />}>
          <Route index element={<StableDashboardPage />} />
          <Route path="rooms" element={<PlaceholderPage titleKey="tab_rooms" />} />
          <Route path="horses" element={<PlaceholderPage titleKey="tab_stable_horses" />} />
          <Route path="requests" element={<PlaceholderPage titleKey="tab_stable_requests" />} />
          <Route path="more" element={<AccountPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route element={<OwnerLayout />}>
        <Route index element={<OwnerHomePage />} />
        <Route path="horses" element={<PlaceholderPage titleKey="tab_horses" />} />
        <Route path="directory" element={<PlaceholderPage titleKey="tab_directory" />} />
        <Route path="requests" element={<PlaceholderPage titleKey="tab_requests" />} />
        <Route path="account" element={<AccountPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ProtectedRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
