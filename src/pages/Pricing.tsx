import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Zap,
  Crown,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/ui/Button';
import { pricingTiers } from '../utils/mockData';

const featureComparison = [
  { feature: 'AI Interview Practice', free: '3/month', pro: 'Unlimited', premium: 'Unlimited' },
  { feature: 'Resume Analysis', free: '1 scan', pro: '10/month', premium: 'Unlimited' },
  { feature: 'Auto Apply', free: false, pro: '10/day', premium: '25/day' },
  { feature: 'Job Matching', free: 'Basic', pro: 'Advanced', premium: 'AI-Powered' },
  { feature: 'Analytics Dashboard', free: 'Basic', pro: 'Advanced', premium: 'Full Suite' },
  { feature: 'Mock Interviews', free: false, pro: true, premium: true },
  { feature: 'Custom AI Coaching', free: false, pro: false, premium: true },
  { feature: 'Priority Support', free: false, pro: true, premium: true },
  { feature: 'API Access', free: false, pro: false, premium: true },
  { feature: 'Team Collaboration', free: false, pro: false, premium: true },
];

const tierIcons: Record<string, React.ReactNode> = {
  Free: <Zap className="w-6 h-6" />,
  Pro: <Crown className="w-6 h-6" />,
  'Premium AI': <Sparkles className="w-6 h-6" />,
};

const tierStyles: Record<string, { border: string; bg: string; badge: string; button: string; iconBg: string }> = {
  Free: {
    border: 'border-gray-200',
    bg: 'bg-white',
    badge: '',
    button: 'bg-gray-900 hover:bg-gray-800 text-white',
    iconBg: 'bg-gray-100 text-gray-600',
  },
  Pro: {
    border: 'border-blue-300 ring-1 ring-blue-100',
    bg: 'bg-white',
    badge: 'Popular',
    button: 'bg-blue-500 hover:bg-blue-600 text-white',
    iconBg: 'bg-blue-100 text-blue-600',
  },
  'Premium AI': {
    border: 'border-violet-300 ring-2 ring-violet-100',
    bg: 'bg-gradient-to-b from-violet-50/50 to-white',
    badge: 'Most Popular',
    button: 'bg-gradient-to-r from-violet-500 to-indigo-600 hover:from-violet-600 hover:to-indigo-700 text-white',
    iconBg: 'bg-violet-100 text-violet-600',
  },
};

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const getPrice = (price: number) => {
    if (price === 0) return 0;
    return isAnnual ? Math.round(price * 0.8) : price;
  };

  return (
    <div className="min-h-screen bg-[#f0f0ee]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto">
            Choose the plan that fits your career goals. Upgrade or downgrade at any time.
          </p>

          {/* Monthly/Annual Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 bg-white rounded-xl border border-gray-200 shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                !isAnnual ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isAnnual ? 'bg-gray-900 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs rounded-full font-semibold">
                -20%
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {pricingTiers.map((tier: any, index: number) => {
              const style = tierStyles[tier.name] || tierStyles.Free;
              const price = getPrice(tier.price);
              const isPremium = tier.name === 'Premium AI';

              return (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className={`relative rounded-2xl border ${style.border} ${style.bg} p-8 ${
                    isPremium ? 'md:scale-105 md:-my-2 shadow-xl' : 'shadow-sm'
                  } transition-all hover:shadow-lg`}
                >
                  {style.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className={`px-4 py-1 text-xs font-semibold rounded-full ${
                        isPremium
                          ? 'bg-gradient-to-r from-violet-500 to-indigo-600 text-white'
                          : 'bg-blue-500 text-white'
                      }`}>
                        {style.badge}
                      </span>
                    </div>
                  )}

                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${style.iconBg}`}>
                    {tierIcons[tier.name]}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-1">{tier.name}</h3>
                  <p className="text-sm text-gray-500 mb-5">{tier.description}</p>

                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">
                      ${price}
                    </span>
                    {price > 0 && (
                      <span className="text-gray-500 text-sm">/month</span>
                    )}
                    {isAnnual && tier.price > 0 && (
                      <p className="text-xs text-emerald-600 mt-1 font-medium">
                        ${getPrice(tier.price) * 12}/year — Save ${Math.round(tier.price * 12 * 0.2)}/year
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature: string, i: number) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isPremium ? 'text-violet-500' : tier.name === 'Pro' ? 'text-blue-500' : 'text-gray-400'
                        }`} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${style.button}`}
                  >
                    {tier.price === 0 ? 'Get Started' : tier.name === 'Premium AI' ? 'Start Free Trial' : 'Upgrade'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
              Compare all features
            </h2>

            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left py-4 px-6 font-semibold text-gray-900">Feature</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-600">Free</th>
                    <th className="text-center py-4 px-4 font-semibold text-blue-600">Pro</th>
                    <th className="text-center py-4 px-4 font-semibold text-violet-600">Premium AI</th>
                  </tr>
                </thead>
                <tbody>
                  {featureComparison.map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/30 transition-colors">
                      <td className="py-3.5 px-6 text-gray-700 font-medium">{row.feature}</td>
                      {(['free', 'pro', 'premium'] as const).map((plan) => {
                        const value = row[plan];
                        return (
                          <td key={plan} className="py-3.5 px-4 text-center">
                            {value === true ? (
                              <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                            ) : value === false ? (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            ) : (
                              <span className="text-sm text-gray-600">{value}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
