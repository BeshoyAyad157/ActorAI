'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { clsx } from 'clsx'
import {
  LayoutDashboard,
  FileText,
  UserCircle,
  Users,
  BookOpen,
  Plus,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { LanguageToggle } from './LanguageToggle'
import { useState } from 'react'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, labelKey: 'nav.home' },
  { href: '/dashboard/script-breakdown', icon: FileText, labelKey: 'nav.scriptBreakdown' },
  { href: '/dashboard/character-prep', icon: UserCircle, labelKey: 'nav.characterPrep' },
  { href: '/dashboard/scene-partner', icon: Users, labelKey: 'nav.scenePartner' },
  { href: '/dashboard/rehearsal', icon: BookOpen, labelKey: 'nav.rehearsal' },
]

export function Sidebar() {
  const pathname = usePathname()
  const { t, isRTL } = useTranslation()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="hidden md:flex flex-col h-screen bg-void border-e border-border sticky top-0 overflow-hidden flex-shrink-0"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center flex-shrink-0">
          <span className="text-obsidian font-bold text-sm font-display">A</span>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="font-display text-lg text-ivory font-semibold whitespace-nowrap overflow-hidden"
            >
              ActorAI
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* New Project Button */}
      <div className="px-3 py-4">
        <Link href="/dashboard/character-prep/new">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gold/10 border border-gold/20 text-gold hover:bg-gold/20 transition-colors cursor-pointer',
              collapsed && 'justify-center'
            )}
          >
            <Plus size={16} className="flex-shrink-0" />
            {!collapsed && (
              <span className="text-sm font-medium whitespace-nowrap">{t('nav.newProject')}</span>
            )}
          </motion.div>
        </Link>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ href, icon: Icon, labelKey }) => {
          const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href))
          return (
            <Link key={href} href={href}>
              <motion.div
                whileHover={{ x: isRTL ? -2 : 2 }}
                className={clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                  isActive
                    ? 'bg-gold/10 text-gold border border-gold/20'
                    : 'text-mist hover:text-ivory hover:bg-surface',
                  collapsed && 'justify-center'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute start-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-gold rounded-full"
                    transition={{ type: 'spring', bounce: 0.2 }}
                  />
                )}
                <Icon size={18} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm font-medium whitespace-nowrap">{t(labelKey)}</span>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-border space-y-2">
        {!collapsed && <LanguageToggle />}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 rounded-lg text-smoke hover:text-mist hover:bg-surface transition-colors"
        >
          {collapsed
            ? <ChevronRight size={16} />
            : <ChevronLeft size={16} />}
        </button>
      </div>
    </motion.aside>
  )
}
