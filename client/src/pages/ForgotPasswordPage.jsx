import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Mail, ArrowLeft } from 'lucide-react'

export default function ForgotPasswordPage() {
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
          <h1 className="text-2xl font-bold text-gray-900">Reset Password</h1>
          <p className="text-gray-500 text-sm mt-1">Password reset is handled via admin. Contact support.</p>
        </div>
        <div className="card text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto" style={{ background: 'linear-gradient(135deg,#7c3aed18,#4f46e514)' }}>
            <Mail size={24} className="text-violet-600" />
          </div>
          <p className="text-sm text-gray-600">Contact us at <a href="mailto:support@validateai.io" className="text-violet-600 font-semibold">support@validateai.io</a> to reset your password.</p>
          <Link to="/login" className="btn-secondary w-full justify-center inline-flex">
            <ArrowLeft size={14} /> Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
