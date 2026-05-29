import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard, Zap, Wand2, User, LogOut, Menu, X,
  BarChart3, FolderOpen, TrendingUp, Swords, DollarSign,
  Megaphone, BrainCircuit, FileText, Palette, Rocket, Trophy,
  Bell, Settings, CreditCard, HelpCircle, Star, ChevronDown,
  Sparkles, Globe
} from 'lucide-react'

const navGroups = [
  {
    label: 'Core',
    items: [
      { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: '#7c3aed' },
      { path: '/validate', icon: Zap, label: 'Validate Idea', color: '#f59e0b', badge: 'AI' },
      { path: '/ai-tools', icon: Wand2, label: 'AI Tools', color: '#ec4899', badge: '20' },
      { path: '/ai-workspace', icon: BrainCircuit, label: 'AI Workspace', color: '#06b6d4' },
    ]
  },
  {
    label: 'Business',
    items: [
      { path: '/projects', icon: FolderOpen, label: 'Projects', color: '#10b981' },
      { path: '/analytics', icon: BarChart3, label: 'Analytics', color: '#f59e0b' },
      { path: '/market-research', icon: TrendingUp, label: 'Market Research', color: '#6366f1' },
      { path: '/competitor-hub', icon: Swords, label: 'Competitor Hub', color: '#ef4444' },
      { path: '/revenue-center', icon: DollarSign, label: 'Revenue Center', color: '#10b981' },
      { path: '/marketing-lab', icon: Megaphone, label: 'Marketing Lab', color: '#f97316' },
    ]
  },
  {
    label: 'Tools',
    items: [
      { path: '/reports', icon: FileText, label: 'Reports', color: '#8b5cf6' },
      { path: '/brand-studio', icon: Palette, label: 'Brand Studio', color: '#ec4899' },
      { path: '/launch-planner', icon: Rocket, label: 'Launch Planner', color: '#f59e0b' },
      { path: '/leaderboard', icon: Trophy, label: 'Leaderboard', color: '#f59e0b' },
    ]
  },
  {
    label: 'Account',
    items: [
      { path: '/profile', icon: User, label: 'Profile', color: '#6b7280' },
      { path: '/settings', icon: Settings, label: 'Settings', color: '#6b7280' },
      { path: '/subscription', icon: CreditCard, label: 'Subscription', color: '#10b981', badge: 'Pro' },
    ]
  }
]

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [collapsedGroups, setCollapsedGroups] = useState({})
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const toggleGroup = (label) => setCollapsedGroups(p => ({ ...p, [label]: !p[label] }))
  const handleLogout = () => { logout(); navigate('/') }

  const SidebarContent = () => (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Logo */}
      <div className={`flex items-center gap-3 p-4 border-b border-gray-100 ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
            <Sparkles size={15} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <p className="font-bold text-gray-900 text-sm leading-tight">ValidateAI</p>
              <p className="text-xs text-gray-400 leading-tight">Startup Intelligence</p>
            </div>
          )}
        </Link>
        {sidebarOpen && (
          <button onClick={() => setSidebarOpen(false)} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hidden lg:block">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {navGroups.map(group => (
          <div key={group.label} className="mb-2">
            {sidebarOpen && (
              <button
                onClick={() => toggleGroup(group.label)}
                className="flex items-center justify-between w-full px-2 py-1 mb-1"
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">{group.label}</span>
                <ChevronDown size={11} className={`text-gray-300 transition-transform ${collapsedGroups[group.label] ? '-rotate-90' : ''}`} />
              </button>
            )}
            {!collapsedGroups[group.label] && group.items.map(item => {
              const active = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileSidebarOpen(false)}
                  className={`sidebar-link group relative ${
                    active
                      ? 'text-violet-700'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  } ${!sidebarOpen ? 'justify-center px-2' : ''}`}
                  style={active ? { background: `${item.color}12` } : {}}
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <item.icon size={16} style={{ color: active ? item.color : undefined }} className="flex-shrink-0" />
                  {sidebarOpen && (
                    <>
                      <span className="flex-1 text-sm">{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-md text-[10px] font-bold text-white" style={{background: item.color}}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full" style={{background: item.color}} />}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-gray-100 p-3">
        {sidebarOpen ? (
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-gray-50 cursor-pointer group">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate capitalize">{user?.plan || 'free'} plan</p>
            </div>
            <button onClick={handleLogout} className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 text-gray-400 transition-all">
              <LogOut size={14} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <button onClick={handleLogout} className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 text-gray-400">
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  )

  const currentLabel = navGroups.flatMap(g => g.items).find(i => i.path === location.pathname)?.label || 'Dashboard'

  return (
    <div className="flex h-screen overflow-hidden" style={{background:'#f8f7ff'}}>
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col bg-white border-r border-gray-100/80 transition-all duration-300 flex-shrink-0 ${sidebarOpen ? 'w-56' : 'w-14'}`}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setMobileSidebarOpen(false)} />
            <motion.aside initial={{ x: -230 }} animate={{ x: 0 }} exit={{ x: -230 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 h-full w-56 bg-white border-r border-gray-100 z-50 lg:hidden">
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => { setSidebarOpen(!sidebarOpen); setMobileSidebarOpen(!mobileSidebarOpen) }}
              className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
              <Menu size={18} />
            </button>
            <div>
              <h1 className="font-semibold text-gray-900 text-sm leading-tight">{currentLabel}</h1>
              <p className="text-xs text-gray-400 leading-tight">ValidateAI Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full ring-2 ring-white" />
            </button>
            <Link to="/validate" className="btn-primary text-xs hidden sm:flex">
              <Zap size={13} /> New Validation
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
