import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { Sparkles, Loader2, Mail, Lock, User, Eye, EyeOff, CheckCircle } from 'lucide-react'

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { signup } = useAuth()
  const navigate = useNavigate()

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) return toast.error('Password must be 6+ characters')
    setLoading(true)
    try {
      await signup(form.name, form.email, form.password)
      navigate('/dashboard')
      toast.success('Welcome to ValidateAI! 🚀')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed')
    } finally { setLoading(false) }
  }

  const perks = ['3 free startup validations', 'Access to 20 AI tools', 'Market analysis & reports', 'AI Co-Founder chat']

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">ValidateAI</span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Start for free</h1>
          <p className="text-gray-500 text-sm mt-1">Join thousands of founders building smarter</p>
        </div>

        <div className="card">
          <div className="grid grid-cols-2 gap-2 mb-5 p-3 bg-gray-50 rounded-xl">
            {perks.map(p => (
              <div key={p} className="flex items-center gap-1.5 text-xs text-gray-600">
                <CheckCircle size={11} className="text-emerald-500 flex-shrink-0" /> {p}
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
              <div className="relative">
                <input value={form.name} onChange={e => set('name', e.target.value)} required
                  placeholder="Your name" className="input-field pl-10" />
                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
              <div className="relative">
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} required
                  placeholder="you@startup.com" className="input-field pl-10" />
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">Password</label>
              <div className="relative">
                <input type={show ? 'text' : 'password'} value={form.password} onChange={e => set('password', e.target.value)} required
                  placeholder="Min 6 characters" className="input-field pl-10 pr-10" />
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {show ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 disabled:opacity-50">
              {loading ? <><Loader2 size={15} className="animate-spin" /> Creating account...</> : 'Create Free Account'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-600 font-semibold hover:text-violet-700">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
