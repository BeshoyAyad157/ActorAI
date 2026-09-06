'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Language = 'en' | 'ar'

interface LanguageStore {
  lang: Language
  isRTL: boolean
  setLang: (lang: Language) => void
  toggleLang: () => void
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      lang: 'en',
      isRTL: false,
      setLang: (lang: Language) => {
        const isRTL = lang === 'ar'
        set({ lang, isRTL })
        // Apply RTL to document
        if (typeof document !== 'undefined') {
          document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
          document.documentElement.lang = lang
        }
      },
      toggleLang: () => {
        set((state) => {
          const newLang: Language = state.lang === 'en' ? 'ar' : 'en'
          const isRTL = newLang === 'ar'
          if (typeof document !== 'undefined') {
            document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
            document.documentElement.lang = newLang
          }
          return { lang: newLang, isRTL }
        })
      },
    }),
    {
      name: 'actor-ai-language',
    }
  )
)
