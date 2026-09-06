'use client'

import { useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { FileText, UserCircle, Users, BookOpen, ArrowRight, Star, Sparkles } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useLanguageStore } from '@/shared/store/languageStore'
import { LanguageToggle } from '@/shared/components/layout/LanguageToggle'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'

const modules = [
  {
    icon: FileText,
    titleKey: 'landing.modules.breakdown.title',
    descKey: 'landing.modules.breakdown.desc',
    href: '/dashboard/script-breakdown',
    color: 'from-blue-900/20 to-transparent',
    borderColor: 'border-blue-800/30 hover:border-blue-600/50',
    iconColor: 'text-blue-400',
    number: '01',
  },
  {
    icon: UserCircle,
    titleKey: 'landing.modules.character.title',
    descKey: 'landing.modules.character.desc',
    href: '/dashboard/character-prep',
    color: 'from-gold-subtle/40 to-transparent',
    borderColor: 'border-gold/20 hover:border-gold/50',
    iconColor: 'text-gold',
    number: '02',
  },
  {
    icon: Users,
    titleKey: 'landing.modules.scene.title',
    descKey: 'landing.modules.scene.desc',
    href: '/dashboard/scene-partner',
    color: 'from-purple-900/20 to-transparent',
    borderColor: 'border-purple-800/30 hover:border-purple-600/50',
    iconColor: 'text-purple-400',
    number: '03',
  },
  {
    icon: BookOpen,
    titleKey: 'landing.modules.rehearsal.title',
    descKey: 'landing.modules.rehearsal.desc',
    href: '/dashboard/rehearsal',
    color: 'from-emerald/30 to-transparent',
    borderColor: 'border-green-800/30 hover:border-green-600/50',
    iconColor: 'text-green-400',
    number: '04',
  },
]

const methodologies = [
  'landing.methodology.stanislavski',
  'landing.methodology.meisner',
  'landing.methodology.chekhov',
  'landing.methodology.method',
]

const forWhoItems = [
  { titleKey: 'landing.forWho.students', descKey: 'landing.forWho.studentsDesc', emoji: '🎓' },
  { titleKey: 'landing.forWho.professionals', descKey: 'landing.forWho.professionalsDesc', emoji: '🎭' },
  { titleKey: 'landing.forWho.coaches', descKey: 'landing.forWho.coachesDesc', emoji: '📖' },
  { titleKey: 'landing.forWho.companies', descKey: 'landing.forWho.companiesDesc', emoji: '🏛️' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function LandingPage() {
  const { t, lang } = useTranslation()
  const { setLang } = useLanguageStore()

  // Apply font class based on language
  useEffect(() => {
    document.body.style.fontFamily = lang === 'ar'
      ? "'Cairo', sans-serif"
      : "'Inter', system-ui, sans-serif"
  }, [lang])

  return (
    <div className="min-h-screen bg-obsidian overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center">
              <span className="text-obsidian font-bold text-sm font-display">A</span>
            </div>
            <span className="font-display text-lg text-ivory font-semibold">ActorAI</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block w-36">
              <LanguageToggle />
            </div>
            <Link href="/dashboard">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight size={14} />}>
                {t('landing.hero.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-4 pt-16">
        {/* Spotlight effect */}
        <div className="absolute inset-0 bg-spotlight pointer-events-none" />

        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl"
          />
          <motion.div
            animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.2, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute top-1/3 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-600/5 blur-3xl"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <Badge variant="gold">
              <Sparkles size={12} />
              {t('landing.hero.tagline')}
            </Badge>
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-ivory mb-6 leading-tight">
            {t('landing.hero.title')}{' '}
            <span className="text-gradient-gold">{t('landing.hero.titleHighlight')}</span>
          </h1>

          <p className="text-mist text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('landing.hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
                className="shadow-gold-lg"
              >
                {t('landing.hero.cta')}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex items-center justify-center gap-8 sm:gap-12"
          >
            {[
              { label: 'Modules', value: '4' },
              { label: 'Life Stages', value: '7' },
              { label: 'Methods', value: '4' },
              { label: 'Free', value: '100%' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl sm:text-3xl text-gold">{stat.value}</div>
                <div className="text-smoke text-xs sm:text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-smoke text-xs flex flex-col items-center gap-1"
        >
          <span>scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-smoke to-transparent" />
        </motion.div>
      </section>

      {/* Modules Section */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">{t('landing.modules.title')}</h2>
            <div className="w-16 h-px bg-gold mx-auto" />
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {modules.map((mod) => {
              const Icon = mod.icon
              return (
                <motion.div key={mod.number} variants={itemVariants}>
                  <Link href={mod.href}>
                    <div
                      className={`relative group rounded-2xl border ${mod.borderColor} bg-gradient-to-br ${mod.color} p-8 cursor-pointer transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1`}
                    >
                      <div className="flex items-start gap-5">
                        <div className={`${mod.iconColor} p-3 rounded-xl bg-void border border-border flex-shrink-0`}>
                          <Icon size={24} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-display text-xl text-ivory font-semibold">
                              {t(mod.titleKey)}
                            </h3>
                            <span className="text-smoke text-sm font-mono">{mod.number}</span>
                          </div>
                          <p className="text-mist text-sm leading-relaxed">{t(mod.descKey)}</p>
                        </div>
                      </div>
                      <div className="mt-6 flex items-center gap-2 text-mist group-hover:text-ivory transition-colors text-sm font-medium">
                        <span>Explore</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* For Who Section */}
      <section className="py-24 px-4 sm:px-6 bg-void/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title mb-4">{t('landing.forWho.title')}</h2>
            <div className="w-16 h-px bg-gold mx-auto" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {forWhoItems.map((item, i) => (
              <motion.div
                key={item.titleKey}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-surface border border-border hover:border-gold/30 transition-all"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="font-display text-lg text-ivory mb-2">{t(item.titleKey)}</h3>
                <p className="text-smoke text-sm">{t(item.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title mb-4">{t('landing.methodology.title')}</h2>
            <p className="text-mist mb-10">{t('landing.methodology.subtitle')}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {methodologies.map((key) => (
                <Badge key={key} variant="gold" className="text-sm px-4 py-2">
                  <Star size={12} />
                  {t(key)}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative rounded-3xl border-gold-subtle bg-gold-subtle/20 p-12 overflow-hidden">
            <div className="absolute inset-0 bg-spotlight opacity-50" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="font-display text-4xl text-ivory mb-4">Ready to craft your character?</h2>
              <p className="text-mist mb-8">Free. No signup required to start. Built for actors, by people who love the craft.</p>
              <Link href="/dashboard">
                <Button variant="primary" size="lg" rightIcon={<ArrowRight size={18} />}>
                  {t('landing.hero.cta')}
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 text-center text-smoke text-sm">
        <p>ActorAI — Built with respect for the craft. Powered by Groq AI.</p>
      </footer>
    </div>
  )
}
