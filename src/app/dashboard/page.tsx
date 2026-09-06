'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FileText, UserCircle, Users, BookOpen, Plus, ArrowRight } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useProjectStore } from '@/shared/store/projectStore'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'

export default function DashboardHome() {
  const { t, lang } = useTranslation()
  const projects = useProjectStore((state) => state.projects)

  const quickActions = [
    {
      titleKey: 'landing.modules.breakdown.title',
      descKey: 'scriptBreakdown.subtitle',
      href: '/dashboard/script-breakdown',
      icon: FileText,
      color: 'text-blue-400',
      bg: 'bg-blue-900/20 border-blue-800/30',
    },
    {
      titleKey: 'landing.modules.character.title',
      descKey: 'characterPrep.subtitle',
      href: '/dashboard/character-prep/new',
      icon: UserCircle,
      color: 'text-gold',
      bg: 'bg-gold-subtle/40 border-gold/20',
    },
    {
      titleKey: 'landing.modules.scene.title',
      descKey: 'scenePartner.subtitle',
      href: '/dashboard/scene-partner',
      icon: Users,
      color: 'text-purple-400',
      bg: 'bg-purple-900/20 border-purple-800/30',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <h1 className="font-display text-3xl md:text-4xl text-ivory mb-2">
            {lang === 'ar' ? 'أهلاً بيك' : 'Welcome back'}
          </h1>
          <p className="text-mist">
            {lang === 'ar' ? 'جاهز للبروفة؟' : 'Ready for rehearsal?'}
          </p>
        </div>
        <Link href="/dashboard/script-breakdown">
          <Button variant="primary" leftIcon={<Plus size={18} />}>
            {t('nav.newProject')}
          </Button>
        </Link>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, i) => {
          const Icon = action.icon
          return (
            <motion.div
              key={action.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={action.href}>
                <Card hover className={`h-full border ${action.bg} transition-colors group`}>
                  <div className={`p-2.5 w-fit rounded-lg bg-void border border-border mb-4 ${action.color}`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-medium text-ivory mb-1 group-hover:text-gold transition-colors">
                    {t(action.titleKey)}
                  </h3>
                  <p className="text-sm text-smoke line-clamp-2">
                    {t(action.descKey)}
                  </p>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Recent Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl text-ivory">{t('rehearsal.projects')}</h2>
          {projects.length > 0 && (
            <Link href="/dashboard/rehearsal" className="text-sm text-gold hover:text-gold-light flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          )}
        </div>

        {projects.length === 0 ? (
          <Card className="text-center py-12 border-dashed border-border bg-transparent">
            <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-4 text-smoke">
              <BookOpen size={20} />
            </div>
            <h3 className="text-ivory font-medium mb-1">{t('rehearsal.noProjects')}</h3>
            <p className="text-sm text-mist mb-6 max-w-sm mx-auto">
              Start by breaking down a script or creating a new character profile.
            </p>
            <Link href="/dashboard/script-breakdown">
              <Button variant="secondary">{t('nav.scriptBreakdown')}</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.slice(0, 4).map((project) => (
              <Link key={project.id} href={`/dashboard/rehearsal/${project.id}`}>
                <Card hover className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-medium text-ivory mb-1">{project.name}</h3>
                      <p className="text-sm text-mist">{project.scriptTitle}</p>
                    </div>
                    <Badge variant={project.progress === 100 ? 'emerald' : 'gold'}>
                      {project.progress}%
                    </Badge>
                  </div>
                  <div className="mt-auto pt-4 border-t border-border flex items-center gap-4 text-xs text-smoke">
                    <span className="flex items-center gap-1.5">
                      <UserCircle size={14} /> {project.characters.length}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FileText size={14} /> {project.breakdowns.length}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users size={14} /> {project.sessions.length}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
