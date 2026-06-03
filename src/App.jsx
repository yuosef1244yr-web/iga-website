import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Shield, Menu, X, Globe, User } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { supabase } from './supabaseClient'

// Pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Dashboard from './pages/Dashboard'
import Submit from './pages/Submit'
import Auth from './pages/Auth'

function Navbar({ user }) {
  const { t, i18n } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const isRTL = i18n.language === 'ar'

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en'
    i18n.changeLanguage(newLang)
  }

  return (
    <nav className="fixed w-full z-50 bg-primary/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-accent p-2 rounded-xl group-hover:rotate-12 transition-transform relative">
                <Shield className="h-6 w-6 text-primary" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 border-2 border-primary rounded-full animate-pulse"></span>
              </div>
              <span className="text-3xl font-black tracking-tighter text-white">VSS</span>
            </Link>
          
          <div className="hidden md:flex items-center gap-10">
            {[
              { name: t('nav_home'), path: '/' },
              { name: t('nav_about'), path: '/about' },
              { name: t('nav_services'), path: '/services' },
              { name: t('nav_submit'), path: '/submit' },
              { name: t('nav_verify'), path: '/verify' }
            ].map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-sm font-bold tracking-widest uppercase transition-all hover:text-accent ${
                  location.pathname === link.path ? 'text-accent' : 'text-white/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center gap-6 ms-6 ps-6 border-s border-white/10">
              <button 
                onClick={toggleLanguage} 
                className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:text-accent transition-colors"
              >
                <Globe className="h-4 w-4" />
                <span>{i18n.language === 'en' ? 'AR' : 'EN'}</span>
              </button>
              {user ? (
                <Link to="/dashboard" className="flex items-center gap-2 bg-accent text-primary px-6 py-3 rounded-full font-bold hover:bg-accent-dark transition-all">
                  <User size={18} />
                  <span>{t('dashboard')}</span>
                </Link>
              ) : (
                <Link to="/auth" className="flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-bold hover:bg-accent transition-all">
                  <User size={18} />
                  <span>{t('login')}</span>
                </Link>
              )}
            </div>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-8 space-y-6">
              {[
                { name: t('nav_home'), path: '/' },
                { name: t('nav_about'), path: '/about' },
                { name: t('nav_services'), path: '/services' },
                { name: t('nav_verify'), path: '/verify' }
              ].map((item) => (
                <Link 
                  key={item.name}
                  to={item.path}
                  className="block text-2xl font-bold hover:text-accent"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <hr className="border-white/10" />
              <button onClick={toggleLanguage} className="flex items-center gap-2 text-xl font-bold">
                <Globe className="h-6 w-6" />
                {i18n.language === 'en' ? 'العربية' : 'English'}
              </button>
              <Link 
                to={user ? "/dashboard" : "/auth"}
                className="block w-full bg-accent text-primary py-4 rounded-2xl font-bold text-xl text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {user ? t('dashboard') : t('login_signup')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

function App() {
  const { t, i18n } = useTranslation()
  const [user, setUser] = useState(null)
  const isRTL = i18n.language === 'ar'

  useEffect(() => {
    // Check active sessions and sets up a listener to auth state changes
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return (
    <Router>
      <div className={`min-h-screen bg-primary text-white selection:bg-accent selection:text-primary ${isRTL ? 'font-arabic' : 'font-sans'}`}>
        <Navbar user={user} />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/submit" element={<Submit />} />
            <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth />} />
            <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/auth" />} />
            <Route path="/verify" element={<Home />} /> {/* Temporary redirect */}
          </Routes>
        </main>

        <footer className="py-24 border-t border-white/5 bg-black/20">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <Shield className="h-8 w-8 text-accent" />
                <span className="text-3xl font-black tracking-tighter">VSS</span>
              </div>
              <p className="text-white/30 text-lg max-w-sm leading-relaxed">
                {t('footer_desc')}
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-sm">{t('navigation')}</h4>
              <ul className="grid grid-cols-1 gap-4 text-white/30 font-medium">
                <li><Link to="/about" className="hover:text-accent transition-colors">{t('about_us_title')}</Link></li>
                <li><Link to="/services" className="hover:text-accent transition-colors">{t('what_we_grade_title')}</Link></li>
                <li><Link to="/pricing" className="hover:text-accent transition-colors">{t('pricing_turnaround')}</Link></li>
                <li><Link to="/guarantee" className="hover:text-accent transition-colors">{t('grade_guarantee')}</Link></li>
                <li><Link to="/price-guide" className="hover:text-accent transition-colors">{t('price_guide')}</Link></li>
                <li><Link to="/registry" className="hover:text-accent transition-colors">{t('registry')}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-8 tracking-widest uppercase text-sm">{t('resources')}</h4>
              <ul className="space-y-4 text-white/30 font-medium">
                <li><Link to="/security" className="hover:text-accent transition-colors">{t('security_center')}</Link></li>
                <li><Link to="/glossary" className="hover:text-accent transition-colors">{t('glossary')}</Link></li>
                <li><Link to="/holders" className="hover:text-accent transition-colors">{t('holders_labels')}</Link></li>
                <li><Link to="/dealer-program" className="hover:text-accent transition-colors">{t('dealer_program')}</Link></li>
                <li>Authorized Dealers</li>
                <li>Support Center</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/10 text-xs font-bold tracking-widest uppercase">
            <span>© 2026 Verification & Standard Services</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">{t('privacy_policy')}</a>
              <a href="#" className="hover:text-white transition-colors">{t('terms_of_service')}</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
