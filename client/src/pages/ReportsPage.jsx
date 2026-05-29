import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { reports as reportsAPI } from '../services/api'
import { PageHeader, EmptyState, Skeleton } from '../components/ui'
import { FileText, Zap, ExternalLink, Trash2, Search, Filter } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function ReportsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    reportsAPI.getAll().then(r => setData(r.data.reports || [])).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const del = async (id) => {
    if (!confirm('Delete?')) return
    await reportsAPI.delete(id).catch(() => toast.error('Failed'))
    setData(p => p.filter(r => r._id !== id)); toast.success('Deleted')
  }

  const filtered = data.filter(r => r.startupName?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <PageHeader title="Reports" description="All your AI-generated startup validation reports"
        action={<Link to="/validate" className="btn-primary text-xs"><Zap size={13} /> New Report</Link>} />

      <div className="flex gap-3 mb-4">
        <div className="relative flex-1 max-w-xs">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search reports..." className="input-field pl-9" />
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <EmptyState icon={FileText} title="No reports yet" description="Generate your first validation report."
            action={<Link to="/validate" className="btn-primary text-xs"><Zap size={13} /> Validate Idea</Link>} />
        </div>
      ) : (
        <div className="card divide-y divide-gray-50">
          {filtered.map((r, i) => (
            <motion.div key={r._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                {r.startupName?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-gray-900 truncate">{r.startupName}</p>
                <p className="text-xs text-gray-400">{r.industry} · {new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className={`text-sm font-bold ${r.validationScore >= 70 ? 'text-emerald-600' : r.validationScore >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                    {r.validationScore}/100
                  </span>
                </div>
                <Link to={`/report/${r._id}`} className="p-2 rounded-xl hover:bg-violet-50 hover:text-violet-600 text-gray-400 transition-colors">
                  <ExternalLink size={14} />
                </Link>
                <button onClick={() => del(r._id)} className="p-2 rounded-xl hover:bg-red-50 hover:text-red-500 text-gray-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
