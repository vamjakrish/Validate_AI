import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { auth } from '../services/api'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { PageHeader } from '../components/ui'
import { Save, Loader2, User, Mail, Shield, Activity } from 'lucide-react'

export default function ProfilePage() {
  const { user, setUser } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [loading, setLoading] = useState(false)

  const save = async () => {
    setLoading(true)
    try {
      const r = await auth.updateProfile({ name, email })
      setUser?.(r.data.user)
      toast.success('Profile saved!')
    } catch (e) { toast.error(e.response?.data?.message || 'Failed') }
    finally { setLoading(false) }
  }

  const stats = [
    { icon: Activity, label: 'Validations Used', value: user?.validationsUsed || 0, color: '#7c3aed' },
    { icon: Shield, label: 'AI Tool Uses', value: user?.aiUsage || 0, color: '#10b981' },
    { icon: User, label: 'Plan', value: (user?.plan || 'free').toUpperCase(), color: '#f59e0b' },
  ]

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <PageHeader title="Profile" description="Manage your account information" />

      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map(s => (
          <div key={s.label} className="card text-center">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2" style={{background:`${s.color}15`}}>
              <s.icon size={16} style={{color:s.color}} />
            </div>
            <p className="font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card space-y-5">
        <div className="flex items-center gap-4 p-4 rounded-xl" style={{background:'linear-gradient(135deg,#faf5ff,#ede9fe)'}}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl font-bold" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-gray-900">{user?.name}</h3>
            <p className="text-sm text-gray-500">{user?.email}</p>
            <span className="badge mt-1" style={{background:'#7c3aed18',color:'#7c3aed'}}>{user?.plan || 'free'} plan</span>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
          <input value={name} onChange={e => setName(e.target.value)} className="input-field" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Email Address</label>
          <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="input-field" />
        </div>
        <button onClick={save} disabled={loading} className="btn-primary">
          {loading ? <><Loader2 size={14} className="animate-spin" /> Saving...</> : <><Save size={14} /> Save Profile</>}
        </button>
      </motion.div>
    </div>
  )
}
