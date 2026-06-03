import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Send, FileText, Package, CreditCard, ChevronRight } from 'lucide-react'

export default function Submit() {
  const { t } = useTranslation()
  const [step, setStep] = useState(1)

  const steps = [
    { id: 1, title: t('item_details'), icon: FileText },
    { id: 2, title: t('service_level'), icon: Package },
    { id: 3, title: t('payment'), icon: CreditCard },
    { id: 4, title: t('confirm'), icon: Send }
  ]

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('start_submission')}</h1>
          <p className="text-white/40 text-lg">{t('submission_desc')}</p>
        </div>

        {/* Stepper */}
        <div className="flex justify-between mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -z-10" />
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                step >= s.id ? 'bg-accent text-primary scale-110 shadow-lg' : 'bg-primary border border-white/10 text-white/20'
              }`}>
                <s.icon size={20} />
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest ${
                step >= s.id ? 'text-accent' : 'text-white/20'
              }`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        {/* Form Content */}
        <motion.div 
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white/5 border border-white/10 rounded-[3rem] p-10 md:p-16"
        >
          {step === 1 && (
            <div className="space-y-8">
              <h3 className="text-2xl font-bold mb-8">{t('tell_us_about_items')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-widest">{t('item_type')}</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-accent outline-none">
                    <option>{t('coins')}</option>
                    <option>{t('medals')}</option>
                    <option>{t('banknotes')}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-widest">{t('year_date')}</label>
                  <input type="text" placeholder="e.g. 1922" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-accent outline-none" />
                </div>
                <div className="col-span-full space-y-2">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-widest">{t('description')}</label>
                  <textarea rows="4" placeholder={t('tell_us_about_items')} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-accent outline-none" />
                </div>
              </div>
              <button 
                onClick={() => setStep(2)}
                className="w-full bg-accent text-primary py-5 rounded-2xl font-bold text-xl hover:bg-accent-dark transition-all flex items-center justify-center gap-2"
              >
                {t('next_step')} <ChevronRight />
              </button>
            </div>
          )}

          {step > 1 && (
            <div className="text-center py-20">
              <h3 className="text-3xl font-bold mb-4">{t('confirm')}</h3>
              <p className="text-white/40 mb-10 text-lg">{t('submission_desc')}</p>
              <button 
                onClick={() => setStep(step === 4 ? 1 : step + 1)}
                className="bg-accent text-primary px-12 py-4 rounded-full font-bold text-lg"
              >
                {step === 4 ? t('get_started') : t('next_step')}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
