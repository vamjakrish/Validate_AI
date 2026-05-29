import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { lazy, Suspense } from 'react'
import DashboardLayout from './layouts/DashboardLayout'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const SignupPage = lazy(() => import('./pages/SignupPage'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ValidatePage = lazy(() => import('./pages/ValidatePage'))
const ReportPage = lazy(() => import('./pages/ReportPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const AIToolsPage = lazy(() => import('./pages/AIToolsPage'))
const AIWorkspacePage = lazy(() => import('./pages/AIWorkspacePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const MarketResearchPage = lazy(() => import('./pages/MarketResearchPage'))
const CompetitorHubPage = lazy(() => import('./pages/CompetitorHubPage'))
const RevenueCenterPage = lazy(() => import('./pages/RevenueCenterPage'))
const MarketingLabPage = lazy(() => import('./pages/MarketingLabPage'))
const ReportsPage = lazy(() => import('./pages/ReportsPage'))
const BrandStudioPage = lazy(() => import('./pages/BrandStudioPage'))
const LaunchPlannerPage = lazy(() => import('./pages/LaunchPlannerPage'))
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const SubscriptionPage = lazy(() => import('./pages/SubscriptionPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center gradient-bg">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"/>
      </div>
      <p className="text-sm text-gray-500 font-medium">Loading ValidateAI...</p>
    </div>
  </div>
)

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <Spinner />
  return user ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <Spinner />
  return user ? <Navigate to="/dashboard" replace /> : children
}

const DL = ({ children }) => (
  <ProtectedRoute><DashboardLayout>{children}</DashboardLayout></ProtectedRoute>
)

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{
          style: { fontFamily: 'Poppins,sans-serif', fontSize: '13px', borderRadius: '12px', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' },
          success: { iconTheme: { primary: '#7c3aed', secondary: '#fff' } },
        }} />
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />
            <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
            <Route path="/dashboard" element={<DL><DashboardPage /></DL>} />
            <Route path="/validate" element={<DL><ValidatePage /></DL>} />
            <Route path="/report/:id" element={<DL><ReportPage /></DL>} />
            <Route path="/ai-tools" element={<DL><AIToolsPage /></DL>} />
            <Route path="/ai-workspace" element={<DL><AIWorkspacePage /></DL>} />
            <Route path="/projects" element={<DL><ProjectsPage /></DL>} />
            <Route path="/analytics" element={<DL><AnalyticsPage /></DL>} />
            <Route path="/market-research" element={<DL><MarketResearchPage /></DL>} />
            <Route path="/competitor-hub" element={<DL><CompetitorHubPage /></DL>} />
            <Route path="/revenue-center" element={<DL><RevenueCenterPage /></DL>} />
            <Route path="/marketing-lab" element={<DL><MarketingLabPage /></DL>} />
            <Route path="/reports" element={<DL><ReportsPage /></DL>} />
            <Route path="/brand-studio" element={<DL><BrandStudioPage /></DL>} />
            <Route path="/launch-planner" element={<DL><LaunchPlannerPage /></DL>} />
            <Route path="/leaderboard" element={<DL><LeaderboardPage /></DL>} />
            <Route path="/settings" element={<DL><SettingsPage /></DL>} />
            <Route path="/subscription" element={<DL><SubscriptionPage /></DL>} />
            <Route path="/profile" element={<DL><ProfilePage /></DL>} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  )
}
