import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { auth } from '../services/api'
import toast from 'react-hot-toast'
import { PageHeader } from '../components/ui'
import { User, Lock, Bell, Palette, Key, Save, Loader2 } from 'lucide-react'

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
]

export default function SettingsPage() {
  const { user, setUser } = useAuth()
  const [tab, setTab] = useState('profile')
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [loading, setLoading] = useState(false)

  const saveProfile = async () => {
    setLoading(true)
    try {
      const r = await auth.updateProfile({ name, email })
      setUser?.(r.data.user)
      toast.success('Profile updated!')
    } catch (e) { toast.error(e.response?.data?.message || 'Failed') }
    finally { setLoading(false) }
  }

  const savePassword = async () => {
    if (!currentPw || !newPw) return toast.error('Fill in both fields')
    if (newPw.length < 6) return toast.error('Password must be 6+ characters')
    setLoading(true)
    try {
      await auth.updatePassword({ currentPassword: currentPw, newPassword: newPw })
      toast.success('Password updated!')
      setCurrentPw(''); setNewPw('')
    } catch (e) { toast.error(e.response?.data?.message || 'Failed') }
    finally { setLoading(false) }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <PageHeader title="Settings" description="Manage your account preferences" />

      <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1 w-fit">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${tab === t.id ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            <t.icon size={14} /> {t.label}
          </button>
        ))}
      </div>

      <div className="card">
        {tab === 'profile' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">Profile Information</h3>
            <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{user?.name}</p>
                <p className="text-sm text-gray-400">{user?.email}</p>
                <span className="badge mt-1" style={{background:'#7c3aed18',color:'#7c3aed'}}>{user?.plan || 'free'} plan</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="input-field" />
            </div>
            <button onClick={saveProfile} disabled={loading} className="btn-primary">
              {loading ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save Changes
            </button>
          </div>
        )}

        {tab === 'security' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">Change Password</h3>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Current Password</label>
              <input value={currentPw} onChange={e => setCurrentPw(e.target.value)} type="password" className="input-field" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">New Password</label>
              <input value={newPw} onChange={e => setNewPw(e.target.value)} type="password" className="input-field" />
            </div>
            <button onClick={savePassword} disabled={loading} className="btn-primary">
              {loading ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />} Update Password
            </button>
          </div>
        )}

        {tab === 'notifications' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">Notification Preferences</h3>
            {[['Email Notifications', 'Receive validation reports via email', true],
              ['Weekly Digest', 'Get a weekly summary of your startup activities', true],
              ['AI Insights', 'Receive AI-generated market insights', false],
              ['Product Updates', 'Be notified about new features', true],
            ].map(([label, desc, def]) => (
              <div key={label} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50">
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
                <div className={`w-10 h-6 rounded-full relative cursor-pointer transition-colors ${def ? '' : 'bg-gray-200'}`}
                  style={def ? {background:'linear-gradient(135deg,#7c3aed,#4f46e5)'} : {}}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${def ? 'translate-x-5' : 'translate-x-1'}`} />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'api' && (
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 mb-4">API Configuration</h3>
            <div className="p-4 rounded-xl" style={{background:'#7c3aed12',border:'1px solid #7c3aed20'}}>
              <p className="text-sm text-violet-700 font-medium mb-1">🔑 Grok API Key</p>
              <p className="text-xs text-violet-600">Configure your Grok API key in the server's <code className="bg-violet-100 px-1 rounded">.env</code> file: <code className="bg-violet-100 px-1 rounded">GROK_API_KEY=xai-...</code></p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <p className="text-xs font-mono text-gray-600">GROK_API_KEY=xai-your-key-here</p>
              <p className="text-xs font-mono text-gray-600">GROK_MODEL=grok-3</p>
              <p className="text-xs font-mono text-gray-600">MONGODB_URI=mongodb://localhost:27017/validateai</p>
              <p className="text-xs font-mono text-gray-600">JWT_SECRET=your-secret-key</p>
            </div>
            <a href="https://console.x.ai" target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs">
              <Key size={12} /> Get Grok API Key →
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
