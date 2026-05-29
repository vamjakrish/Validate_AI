import { motion } from 'framer-motion'
import { Trophy, Star, Zap, TrendingUp } from 'lucide-react'
import { PageHeader } from '../components/ui'

const leaders = [
  { rank: 1, name: 'Sarah K.', startup: 'MedAI Analytics', score: 94, validations: 47, badge: '🥇' },
  { rank: 2, name: 'James T.', startup: 'GreenFinance', score: 91, validations: 39, badge: '🥈' },
  { rank: 3, name: 'Priya M.', startup: 'EdTech Plus', score: 88, validations: 52, badge: '🥉' },
  { rank: 4, name: 'Alex R.', startup: 'CloudOps AI', score: 85, validations: 28, badge: '⭐' },
  { rank: 5, name: 'Liu W.', startup: 'PropTech Now', score: 82, validations: 31, badge: '⭐' },
  { rank: 6, name: 'Maria G.', startup: 'FoodChain Pro', score: 79, validations: 22, badge: '⭐' },
  { rank: 7, name: 'Tom B.', startup: 'DataSync AI', score: 77, validations: 18, badge: '⭐' },
]

export default function LeaderboardPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <PageHeader title="Leaderboard" description="Top founders by startup validation score" badge="Community" />

      <div className="grid grid-cols-3 gap-4 mb-6">
        {leaders.slice(0,3).map((l, i) => (
          <motion.div key={l.rank} initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.1 }}
            className="card text-center">
            <div className="text-3xl mb-2">{l.badge}</div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
              {l.name[0]}
            </div>
            <p className="font-semibold text-sm text-gray-900">{l.name}</p>
            <p className="text-xs text-gray-400">{l.startup}</p>
            <p className="font-bold mt-1" style={{color:'#7c3aed'}}>{l.score}/100</p>
          </motion.div>
        ))}
      </div>

      <div className="card divide-y divide-gray-50">
        {leaders.map((l, i) => (
          <motion.div key={l.rank} initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay: i*0.05 }}
            className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
            <span className="text-sm font-bold w-6 text-center text-gray-400">{l.badge}</span>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
              {l.name[0]}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-900">{l.name}</p>
              <p className="text-xs text-gray-400">{l.startup}</p>
            </div>
            <div className="flex items-center gap-4 text-right">
              <div>
                <p className="text-xs text-gray-400">Validations</p>
                <p className="font-semibold text-sm text-gray-900">{l.validations}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Avg Score</p>
                <p className="font-bold text-sm" style={{color:'#7c3aed'}}>{l.score}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
