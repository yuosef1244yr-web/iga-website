import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Search, Shield, ArrowRight, User, CheckCircle, Award, ExternalLink, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home() {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const news = [
    { id: 1, title: t('news_1_title'), desc: t('news_1_desc'), date: 'Sept 1, 2025', tag: 'Announcement' },
    { id: 2, title: t('news_2_title'), desc: t('news_2_desc'), date: 'Oct 15, 2025', tag: 'Education' },
    { id: 3, title: t('news_3_title'), desc: t('news_3_desc'), date: 'Nov 20, 2025', tag: 'Education' },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-start"
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold mb-8"
              >
                <Shield size={16} />
                <span>{t('hero_subtext')}</span>
              </motion.div>
              <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-[0.9] text-white">
                {t('hero_title').split(' ').map((word, i) => (
                  <span key={i} className={word === 'Accuracy' || word === 'الدقة' ? 'text-accent' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
              <p className="text-xl md:text-2xl text-white/50 mb-12 max-w-xl font-light leading-relaxed">
                {t('hero_subtext')}
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/submit" className="bg-accent text-primary px-12 py-5 rounded-full font-bold text-lg hover:bg-accent-dark transition-all flex items-center justify-center gap-2 group shadow-[0_0_50px_-10px_rgba(197,160,89,0.4)] active:scale-95">
                  {t('get_started')}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform rtl:rotate-180" />
                </Link>
                <button className="bg-white/5 backdrop-blur-xl border border-white/10 px-12 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all active:scale-95">
                  {t('verify')}
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 w-full aspect-square rounded-full bg-gradient-to-br from-accent/20 to-transparent border border-white/5 flex items-center justify-center">
                <Shield className="w-1/2 h-1/2 text-accent/10 animate-pulse" />
                {/* Floating Coin Placeholder */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-accent/40 via-accent/20 to-accent/60 shadow-[0_0_100px_rgba(197,160,89,0.3)] border border-white/20 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent)]" />
                    <span className="text-accent/40 font-black text-4xl uppercase">VSS COIN</span>
                  </div>
                </motion.div>
              </div>
              {/* Decorative Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full -z-10" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/[0.02] rounded-full -z-10" />
            </motion.div>
          </div>
        </div>
        
        {/* Advanced Background */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <div className="w-full h-full bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:60px_60px]" />
          </div>
        </div>
      </section>

      {/* Verification Section - Improved */}
      <section className="py-24 relative mt-[-100px] z-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0a0a] border border-white/10 p-10 md:p-16 rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden group"
          >
            <div className="absolute top-0 end-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
              <Shield size={200} />
            </div>
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">{t('cert_lookup')}</h2>
                <p className="text-white/40 text-lg max-w-xl mx-auto">Instant verification for authenticity and grading using VSS's secure certification database.</p>
              </div>
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-[2] relative group">
                  <Search className="absolute start-6 top-1/2 -translate-y-1/2 h-6 w-6 text-white/20 group-focus-within:text-accent transition-colors" />
                  <input 
                    type="text" 
                    placeholder={t('enter_cert')}
                    className="w-full bg-white/[0.03] border border-white/10 rounded-3xl py-6 ps-16 pe-8 focus:outline-none focus:border-accent focus:bg-white/[0.08] transition-all text-xl placeholder:text-white/10"
                  />
                </div>
                <button className="bg-accent text-primary px-12 py-6 rounded-3xl font-bold text-xl hover:bg-accent-dark transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3">
                  {t('verify')}
                  <CheckCircle size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest News - From Demo */}
      <section className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div className="text-start">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('latest_news')}</h2>
              <p className="text-white/40 text-lg">Stay updated with IGA announcements and numismatic insights.</p>
            </div>
            <Link to="/news" className="hidden md:flex items-center gap-2 text-accent font-bold hover:gap-4 transition-all">
              {t('view_all')} <ArrowRight size={20} className="rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden hover:bg-white/[0.05] transition-all"
              >
                <div className="aspect-[16/10] bg-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute top-6 start-6 px-4 py-1.5 bg-accent text-primary rounded-full text-xs font-black uppercase tracking-widest">
                    {item.tag}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-white/30 text-xs font-bold uppercase tracking-widest mb-4">
                    <Calendar size={14} />
                    {item.date}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors line-clamp-2 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/40 mb-8 line-clamp-3 leading-relaxed">
                    {item.desc}
                  </p>
                  <Link to={`/news/${item.id}`} className="mt-auto flex items-center gap-2 text-white font-bold group-hover:gap-4 transition-all text-sm uppercase tracking-widest">
                    {t('learn_more')} <ArrowRight size={16} className="rtl:rotate-180" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <Link to="/news" className="md:hidden flex items-center justify-center gap-2 text-accent font-bold mt-12">
            {t('view_all')} <ArrowRight size={20} className="rtl:rotate-180" />
          </Link>
        </div>
      </section>

      {/* How it works - Enhanced */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">{t('how_it_works')}</h2>
            <p className="text-white/40 text-xl max-w-2xl mx-auto font-light">From submission to certification in simple steps.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
            {[
              { id: '01', title: t('step_created') },
              { id: '02', title: t('step_received') },
              { id: '03', title: t('step_grading') },
              { id: '04', title: t('step_slabbing') },
              { id: '05', title: t('step_qc') },
              { id: '06', title: t('step_imaging') },
              { id: '07', title: t('step_shipped') },
              { id: '08', title: t('step_completed') }
            ].map((step, i) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                className="relative p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-accent/5 transition-all group flex flex-col items-center text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 shadow-lg group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                  <span className="text-sm font-bold">{step.id}</span>
                </div>
                <h3 className="text-sm font-bold leading-tight">{step.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links / Sections */}
      <section className="py-32 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: t('what_we_grade'), icon: Shield, desc: "We grade coins, medals, tokens and more with international standards.", link: "/services" },
              { title: t('grading_standards'), icon: Award, desc: "Detailed breakdown of the VSS 70-point grading scale.", link: "/resources" },
              { title: t('grade_guarantee'), icon: CheckCircle, desc: t('grade_guarantee_desc'), link: "/guarantee" },
              { title: t('price_guide'), icon: ExternalLink, desc: "Explore current market values for certified items.", link: "/price-guide" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-white/5 border border-white/10 rounded-[2rem] hover:border-accent/30 transition-all cursor-pointer group"
              >
                <item.icon className="h-12 w-12 text-accent mb-8" />
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-white/40 mb-8 leading-relaxed text-sm">{item.desc}</p>
                <Link to={item.link} className="flex items-center gap-2 text-accent font-bold group-hover:gap-4 transition-all">
                  {t('learn_more')} <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced */}
      <section className="py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-accent to-accent-dark p-16 md:p-24 rounded-[4rem] text-center shadow-[0_50px_100px_-20px_rgba(197,160,89,0.3)]"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-primary tracking-tight leading-tight">
              {t('ready_to_submit')}
            </h2>
            <p className="text-primary/70 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium">
              {t('hero_subtext')}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/submit" className="bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-all shadow-2xl">
                {t('get_started')}
              </Link>
              <Link to="/about" className="bg-transparent border-2 border-primary/20 text-primary px-12 py-5 rounded-full font-bold text-xl hover:bg-primary/10 transition-all">
                {t('learn_more')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
