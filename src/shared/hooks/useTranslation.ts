'use client'

import { useLanguageStore } from '@/shared/store/languageStore'
import enStrings from '@/shared/i18n/en.json'
import arStrings from '@/shared/i18n/ar.json'

type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

const translations = { en: enStrings, ar: arStrings }

type TranslationKeys = typeof enStrings

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split('.')
  let current: unknown = obj
  
  for (const key of keys) {
    if (current === null || typeof current !== 'object') return path
    current = (current as Record<string, unknown>)[key]
  }
  
  return typeof current === 'string' ? current : path
}

export function useTranslation() {
  const { lang, isRTL } = useLanguageStore()
  const strings = translations[lang] as Record<string, unknown>

  const t = (key: string): string => {
    return getNestedValue(strings, key)
  }

  return { t, lang, isRTL }
}
