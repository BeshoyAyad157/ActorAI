'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, FileText, UserCircle, Users, BookOpen, LayoutDashboard } from 'lucide-react'
import { clsx } from 'clsx'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { LanguageToggle } from './LanguageToggle'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, labelKey: 'nav.home' },
  { href: '/dashboard/script-breakdown', icon: FileText, labelKey: 'nav.scriptBreakdown' },
  { href: '/dashboard/character-prep', icon: UserCircle, labelKey: 'nav.characterPrep' },
  { href: '/dashboard/scene-partner', icon: Users, labelKey: 'nav.scenePartner' },
  { href: '/dashboard/rehearsal', icon: BookOpen, labelKey: 'nav.rehearsal' },
]

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useTranslation()

  return (
    <>
      {/* Top bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-void border-b border-border sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-gold flex items-center justify-center">
            <span className="text-obsidian font-bold text-xs font-display">A</span>
          </div>
          <span className="font-display text-base text-ivory font-semibold">ActorAI</span>
        </div>
        <button onClick={() => setOpen(true)} className="p-2 text-mist hover:text-ivory transition-colors">
          <Menu size={20} />
        </button>
      </div>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 start-0 w-64 bg-void border-e border-border z-50 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <span className="font-display text-lg text-ivory font-semibold">ActorAI</span>
                <button onClick={() => setOpen(false)} className="p-1.5 text-mist hover:text-ivory transition-colors">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 px-3 py-4 space-y-1">
                {navItems.map(({ href, icon: Icon, labelKey }) => {
                  const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
                  return (
                    <Link key={href} href={href} onClick={() => setOpen(false)}>
                      <div className={clsx(
                        'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
                        isActive ? 'bg-gold/10 text-gold border border-gold/20' : 'text-mist hover:text-ivory hover:bg-surface'
                      )}>
                        <Icon size={18} />
                        <span className="text-sm font-medium">{t(labelKey)}</span>
                      </div>
                    </Link>
                  )
                })}
              </nav>
              <div className="px-3 pb-6">
                <LanguageToggle />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
