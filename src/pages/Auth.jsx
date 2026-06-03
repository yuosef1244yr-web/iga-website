import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { motion } from 'framer-motion'
import { LogIn, UserPlus, Loader2, AlertCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function Auth() {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [isSignUp, setIsSignUp] = useState(false)

  const getErrorMessage = (msg) => {
    if (!msg) return null
    const lowerMsg = msg.toLowerCase()
    if (lowerMsg.includes('invalid format') || lowerMsg.includes('invalid email')) return t('error_invalid_email')
    if (lowerMsg.includes('invalid login credentials')) return t('error_invalid_credentials')
    if (lowerMsg.includes('user already registered')) return t('error_user_exists')
    if (lowerMsg.includes('password should be')) return t('error_weak_password')
    if (lowerMsg.includes('rate limit')) return t('error_rate_limit')
    return t('error_generic')
  }

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) throw error
        alert(t('check_email_confirmation'))
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (error) {
      console.error('Auth Error Details:', error)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/5 border border-white/10 p-8 rounded-[2.5rem] shadow-2xl backdrop-blur-xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">{isSignUp ? t('signup') : t('welcome')}</h1>
          <p className="text-white/40">{isSignUp ? t('ready_to_submit') : t('dashboard_desc')}</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl flex items-center gap-3 text-sm text-start">
              <AlertCircle size={18} className="shrink-0" />
              {getErrorMessage(error)}
            </div>
          )}

          <div className="space-y-2 text-start">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ms-2">{t('email_address')}</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-accent outline-none transition-all text-start dir-ltr"
              placeholder={t('email_address')}
            />
          </div>

          <div className="space-y-2 text-start">
            <label className="text-xs font-bold uppercase tracking-widest text-white/40 ms-2">{t('password')}</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-accent outline-none transition-all text-start"
              placeholder={t('password')}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-accent text-primary py-4 rounded-2xl font-bold text-lg hover:bg-accent-dark transition-all flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" /> : (isSignUp ? <UserPlus size={20} /> : <LogIn size={20} />)}
            {isSignUp ? t('signup') : t('login')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-white/40 hover:text-accent transition-colors text-sm font-medium"
          >
            {isSignUp ? t('already_have_account') : t('dont_have_account')}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
