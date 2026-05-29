import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Animated counter
export function AnimatedCounter({ value, duration = 1500, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) { setCount(value); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [value, duration])
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>
}

// Score Ring
export function ScoreRing({ score, size = 80, color = '#7c3aed', label }) {
  const r = (size - 10) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  return (
    <div className="flex flex-col items-center gap-1">
      <div style={{ width: size, height: size }} className="relative">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e9d5ff" strokeWidth={8} />
          <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
            strokeLinecap="round" strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-bold text-gray-900" style={{ fontSize: size * 0.22 }}>{score}</span>
        </div>
      </div>
      {label && <span className="text-xs text-gray-500 font-medium text-center leading-tight">{label}</span>}
    </div>
  )
}

// Skeleton loader
export function Skeleton({ className = '' }) {
  return <div className={`shimmer rounded-xl ${className}`} />
}

// Stat Card
export function StatCard({ icon: Icon, label, value, change, color = '#7c3aed', suffix = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}18` }}>
          <Icon size={18} style={{ color }} />
        </div>
        {change !== undefined && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${change >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
            {change >= 0 ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
      </div>
      <div className="text-2xl font-bold text-gray-900 mb-0.5">
        <AnimatedCounter value={typeof value === 'number' ? value : parseInt(value) || 0} suffix={suffix} />
      </div>
      <p className="text-xs text-gray-500 font-medium">{label}</p>
    </motion.div>
  )
}

// Empty State
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'linear-gradient(135deg,#7c3aed18,#4f46e514)' }}>
        <Icon size={28} style={{ color: '#7c3aed' }} />
      </div>
      <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
      <p className="text-sm text-gray-500 mb-5 max-w-sm">{description}</p>
      {action}
    </div>
  )
}

// Page Header
export function PageHeader({ title, description, action, badge }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
          {badge && <span className="badge" style={{background:'#7c3aed18', color:'#7c3aed'}}>{badge}</span>}
        </div>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}

// Badge variants
export function Badge({ children, variant = 'default' }) {
  const styles = {
    default: 'bg-gray-100 text-gray-600',
    success: 'bg-emerald-50 text-emerald-600',
    warning: 'bg-amber-50 text-amber-600',
    danger: 'bg-red-50 text-red-500',
    info: 'bg-blue-50 text-blue-600',
    brand: 'text-white',
  }
  return (
    <span className={`badge ${styles[variant]}`} style={variant === 'brand' ? {background:'linear-gradient(135deg,#7c3aed,#4f46e5)'} : {}}>
      {children}
    </span>
  )
}
