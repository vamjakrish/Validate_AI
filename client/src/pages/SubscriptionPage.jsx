import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { CheckCircle, Zap, Crown, Building2, Sparkles } from 'lucide-react'
import { PageHeader } from '../components/ui'

const plans = [
  {
    name: 'Free', icon: Sparkles, price: 0, color: '#6b7280',
    features: ['3 Startup Validations/month', '5 AI Tool uses/month', 'Basic Reports', 'Dashboard Access', 'Community Support'],
    cta: 'Current Plan', disabled: true,
  },
  {
    name: 'Pro', icon: Zap, price: 29, color: '#7c3aed', popular: true,
    features: ['Unlimited Validations', 'All 20 AI Tools (unlimited)', 'Full Validation Reports', 'AI Co-Founder Access', 'Market Research Module', 'Competitor Analysis', 'Revenue Modeling', 'PDF Export', 'Priority Support'],
    cta: 'Upgrade to Pro',
  },
  {
    name: 'Enterprise', icon: Building2, price: 99, color: '#f59e0b',
    features: ['Everything in Pro', 'Team Collaboration (5 seats)', 'Custom Integrations', 'White-label Reports', 'API Access', 'Dedicated Success Manager', 'Custom AI Models', 'SLA Guarantee'],
    cta: 'Contact Sales',
  },
]

export default function SubscriptionPage() {
  const { user } = useAuth()

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <PageHeader title="Subscription" description="Choose the plan that accelerates your startup journey" />

      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium" style={{background:'#7c3aed12',color:'#7c3aed'}}>
          <Crown size={14} /> Currently on <strong>{user?.plan || 'Free'}</strong> plan
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <motion.div key={plan.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className={`card relative ${plan.popular ? 'ring-2' : ''}`}
            style={plan.popular ? { ringColor: plan.color } : {}}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-white text-xs font-bold"
                style={{background:'linear-gradient(135deg,#7c3aed,#4f46e5)'}}>
                Most Popular
              </div>
            )}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:`${plan.color}15`}}>
                <plan.icon size={18} style={{color:plan.color}} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-gray-900">${plan.price}</span>
                  {plan.price > 0 && <span className="text-xs text-gray-400">/month</span>}
                </div>
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {plan.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={13} style={{color:plan.color, flexShrink:0}} /> {f}
                </li>
              ))}
            </ul>

            <button disabled={plan.disabled}
              className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${plan.disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : plan.popular ? 'text-white btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}`}
              style={plan.popular && !plan.disabled ? {} : {}}>
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">
        All plans include SSL security, GDPR compliance, and 99.9% uptime SLA.
        <br />Payment processed securely. Cancel anytime.
      </p>
    </div>
  )
}
