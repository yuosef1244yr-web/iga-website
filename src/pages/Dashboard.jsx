import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { LayoutDashboard, Package, User, Bell, LogOut, ExternalLink, Clock, CheckCircle2 } from 'lucide-react'
import { supabase } from '../supabaseClient'

export default function Dashboard({ user }) {
  const { t } = useTranslation()
  const submissions = [
    { id: 'VSS-7721', status: 'Grading', date: '2026-05-10', items: 3 },
    { id: 'VSS-7654', status: 'Completed', date: '2026-04-28', items: 12 },
    { id: 'VSS-7601', status: 'Receiving', date: '2026-05-15', items: 1 },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="pt-32 pb-20 bg-black/40 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 space-y-2 text-start">
            {[
              { icon: LayoutDashboard, label: t('overview'), active: true },
              { icon: Package, label: t('recent_submissions'), active: false },
              { icon: User, label: t('profile_settings'), active: false },
              { icon: Bell, label: t('notifications'), active: false },
            ].map((item) => (
              <button 
                key={item.label}
                className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all ${
                  item.active ? 'bg-accent text-primary' : 'text-white/40 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </button>
            ))}
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold text-red-500 hover:bg-red-500/10 transition-all mt-8"
            >
              <LogOut size={20} className="rtl:rotate-180" />
              {t('logout')}
            </button>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8 text-start">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{t('welcome_back', { name: user?.email?.split('@')[0] || t('become_member') })}</h1>
                <p className="text-white/40 font-medium">{t('dashboard_desc')}</p>
              </div>
              <button className="bg-accent text-primary px-6 py-3 rounded-full font-bold hover:bg-accent-dark transition-all flex items-center gap-2">
                {t('new_submission')} <ExternalLink size={18} />
              </button>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: t('active_submissions'), value: '2', icon: Clock, color: 'text-blue-400' },
                { label: t('certified_items'), value: '142', icon: CheckCircle2, color: 'text-green-400' },
                { label: t('membership_level'), value: t('become_member'), icon: Award, color: 'text-accent' },
              ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl">
                  <stat.icon className={`${stat.color} mb-4`} size={32} />
                  <p className="text-white/40 font-bold uppercase tracking-widest text-xs mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Submissions Table */}
            <section className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden text-start">
              <div className="p-8 border-b border-white/10 flex justify-between items-center">
                <h3 className="text-xl font-bold">{t('recent_submissions')}</h3>
                <button className="text-accent font-bold hover:underline">{t('view_all_dashboard')}</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start">
                  <thead>
                    <tr className="text-white/20 text-xs font-bold uppercase tracking-widest">
                      <th className="px-8 py-6 text-start">{t('id')}</th>
                      <th className="px-8 py-6 text-start">{t('status')}</th>
                      <th className="px-8 py-6 text-start">{t('date')}</th>
                      <th className="px-8 py-6 text-start">{t('items')}</th>
                      <th className="px-8 py-6 text-end">{t('action')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {submissions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="px-8 py-6 font-bold text-start">{sub.id}</td>
                        <td className="px-8 py-6 text-start">
                          <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase ${
                            sub.status === 'Completed' ? 'bg-green-500/20 text-green-400' : 'bg-accent/20 text-accent'
                          }`}>
                            {sub.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-white/40 text-start">{sub.date}</td>
                        <td className="px-8 py-6 font-bold text-start">{sub.items} {t('items')}</td>
                        <td className="px-8 py-6 text-end">
                          <button className="text-white/20 group-hover:text-accent transition-colors">
                            {t('details')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>

        </div>
      </div>
    </div>
  )
}

function Award({ className, size }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
    </svg>
  )
}
