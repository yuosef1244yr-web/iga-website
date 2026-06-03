import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Shield, Target, Award, CheckCircle } from 'lucide-react'

export default function About() {
  const { t } = useTranslation()

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-accent text-start">{t('about_us_title')}</h1>
            <p className="text-xl text-white/70 leading-relaxed mb-6 text-start">
              {t('about_us_text')}
            </p>
            <p className="text-lg text-white/50 leading-relaxed mb-8 text-start">
              {t('about_us_extended')}
            </p>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3 text-start">
                <Target className="text-accent" />
                {t('our_mission')}
              </h3>
              <p className="text-white/60 text-start">
                {t('mission_text')}
              </p>
            </div>
          </div>
          <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary-light rounded-3xl border border-white/10 flex items-center justify-center p-12">
            <Shield className="w-full h-full text-accent/20" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: t('consistency'), text: t('consistency_desc') },
            { title: t('integrity'), text: t('integrity_desc') },
            { title: t('transparency'), text: t('transparency_desc') }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-accent/50 transition-colors"
            >
              <Award className="h-10 w-10 text-accent mb-6" />
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/40">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
