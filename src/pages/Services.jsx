import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Coins, Medal, StickyNote, CreditCard, ArrowRight } from 'lucide-react'

export default function Services() {
  const { t } = useTranslation()

  const services = [
    { id: 'coins', icon: Coins, title: t('coins'), desc: t('coins_desc') },
    { id: 'medals', icon: Medal, title: t('medals'), desc: t('medals_desc') },
    { id: 'banknotes', icon: StickyNote, title: t('banknotes'), desc: t('banknotes_desc') },
    { id: 'cards', icon: CreditCard, title: t('cards'), desc: t('cards_desc') }
  ]

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('services_hero_title')}</h1>
          <p className="text-xl text-white/60 max-w-3xl mx-auto">
            {t('services_hero_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {services.map((service, i) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="group p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-accent/5 transition-all cursor-default text-start"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <service.icon className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 text-lg leading-relaxed mb-8">{service.desc}</p>
              <button className="flex items-center gap-2 text-accent font-semibold group-hover:gap-4 transition-all">
                {t('learn_more')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Grading Steps */}
        <div className="mb-32">
          <h2 className="text-3xl font-bold mb-12 text-center">{t('grading_process')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { id: 'Created', title: t('step_created') },
              { id: 'Received', title: t('step_received') },
              { id: 'Grading', title: t('step_grading') },
              { id: 'Slabbing', title: t('step_slabbing') },
              { id: 'QC', title: t('step_qc') },
              { id: 'Imaging', title: t('step_imaging') },
              { id: 'Shipped', title: t('step_shipped') },
              { id: 'Completed', title: t('step_completed') }
            ].map((step, i) => (
              <div key={step.id} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 text-accent font-bold">
                  {i + 1}
                </div>
                <span className="text-xs font-bold text-white/60">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Conservation Section */}
        <div className="bg-gradient-to-r from-accent/20 to-transparent border border-accent/20 rounded-[3rem] p-12 md:p-20 text-start">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">{t('conservation_title')}</h2>
            <p className="text-xl text-white/70 leading-relaxed mb-10">
              {t('conservation_desc')}
            </p>
            <button className="bg-accent text-primary px-8 py-4 rounded-full font-bold hover:bg-accent-dark transition-all">
              {t('view_conservation')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
