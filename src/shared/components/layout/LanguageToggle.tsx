'use client'

import { motion } from 'framer-motion'
import { useLanguageStore } from '@/shared/store/languageStore'

export function LanguageToggle() {
  const { lang, toggleLang } = useLanguageStore()

  return (
    <button
      onClick={toggleLang}
      className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-surface border border-border text-sm text-mist hover:text-ivory hover:border-gold/30 transition-all duration-200"
    >
      <span>{lang === 'en' ? '🇬🇧 English' : '🇪🇬 عربي'}</span>
      <motion.div
        animate={{ rotate: lang === 'ar' ? 180 : 0 }}
        className="text-xs text-smoke"
      >
        ⇄
      </motion.div>
    </button>
  )
}
