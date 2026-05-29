import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { reports as reportsAPI } from '../services/api'
import { PageHeader, EmptyState, Skeleton, Badge } from '../components/ui'
import { FolderOpen, Zap, Trash2, ExternalLink, Search } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    reportsAPI.getAll().then(r => setProjects(r.data.reports || [])).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const deleteProject = async (id) => {
    if (!confirm('Delete this project?')) return
    await reportsAPI.delete(id).catch(() => toast.error('Failed to delete'))
    setProjects(p => p.filter(r => r._id !== id))
    toast.success('Deleted')
  }

  const filtered = projects.filter(p => p.startupName?.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <PageHeader title="Projects" description="All your validated startup ideas" badge={`${projects.length} projects`}
        action={<Link to="/validate" className="btn-primary text-xs"><Zap size={13} /> New Validation</Link>} />

      <div className="relative mb-4">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="input-field pl-10 max-w-xs" />
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-40" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="card">
          <EmptyState icon={FolderOpen} title="No projects yet" description="Validate your first startup idea to create a project."
            action={<Link to="/validate" className="btn-primary text-xs"><Zap size={13} /> Start Validating</Link>} />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="card hover:shadow-card-hover transition-all duration-200 hover:-translate-y-1">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                  {p.startupName?.[0]?.toUpperCase()}
                </div>
                <span className={`badge text-xs ${p.validationScore >= 70 ? 'bg-emerald-50 text-emerald-600' : p.validationScore >= 50 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-500'}`}>
                  {p.validationScore}/100
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{p.startupName}</h3>
              <p className="text-xs text-gray-400 mb-1">{p.industry}</p>
              <p className="text-xs text-gray-500 line-clamp-2 mb-4">{p.idea}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString()}</span>
                <div className="flex gap-2">
                  <button onClick={() => deleteProject(p._id)} className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 text-gray-300 transition-colors">
                    <Trash2 size={13} />
                  </button>
                  <Link to={`/report/${p._id}`} className="p-1.5 rounded-lg hover:bg-violet-50 hover:text-violet-600 text-gray-400 transition-colors">
                    <ExternalLink size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
