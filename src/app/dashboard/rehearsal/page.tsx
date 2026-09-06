'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FileText, UserCircle, Users, Plus, ArrowRight, BookOpen } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useProjectStore } from '@/shared/store/projectStore'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'

export default function RehearsalDashboardPage() {
  const { t } = useTranslation()
  const projects = useProjectStore((state) => state.projects)

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-4xl text-ivory mb-2">{t('rehearsal.title')}</h1>
          <p className="text-mist text-lg">{t('rehearsal.subtitle')}</p>
        </div>
        <Link href="/dashboard/script-breakdown">
          <Button variant="primary" leftIcon={<Plus size={18} />}>
            {t('nav.newProject')}
          </Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card className="text-center py-20 border-dashed border-border bg-transparent">
          <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mx-auto mb-6 text-smoke">
            <BookOpen size={32} />
          </div>
          <h2 className="text-xl text-ivory font-medium mb-2">{t('rehearsal.noProjects')}</h2>
          <p className="text-mist mb-8 max-w-md mx-auto">
            Your rehearsal dashboard is empty. Start by uploading a script for breakdown, or create a character profile from scratch.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/dashboard/script-breakdown">
              <Button variant="secondary" leftIcon={<FileText size={16} />}>
                {t('nav.scriptBreakdown')}
              </Button>
            </Link>
            <Link href="/dashboard/character-prep/new">
              <Button variant="secondary" leftIcon={<UserCircle size={16} />}>
                {t('nav.characterPrep')}
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card hover className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-6 md:p-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="font-display text-2xl text-gold">{project.name}</h2>
                    <Badge variant={project.progress === 100 ? 'emerald' : 'surface'}>
                      {project.progress}% Complete
                    </Badge>
                  </div>
                  <p className="text-mist mb-6">{project.scriptTitle}</p>
                  
                  <div className="flex flex-wrap items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-900/20 border border-blue-800/30 text-blue-400 flex items-center justify-center">
                        <FileText size={14} />
                      </div>
                      <span className="text-smoke"><strong className="text-ivory">{project.breakdowns.length}</strong> Breakdowns</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gold-subtle/40 border border-gold/20 text-gold flex items-center justify-center">
                        <UserCircle size={14} />
                      </div>
                      <span className="text-smoke"><strong className="text-ivory">{project.characters.length}</strong> Characters</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-purple-900/20 border border-purple-800/30 text-purple-400 flex items-center justify-center">
                        <Users size={14} />
                      </div>
                      <span className="text-smoke"><strong className="text-ivory">{project.sessions.length}</strong> Sessions</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex md:flex-col gap-3 shrink-0 border-t md:border-t-0 md:border-s border-border pt-6 md:pt-0 md:ps-8">
                  <Link href={`/dashboard/rehearsal/${project.id}`} className="flex-1">
                    <Button variant="primary" fullWidth rightIcon={<ArrowRight size={16} />}>
                      Open Project
                    </Button>
                  </Link>
                  <Button variant="ghost" fullWidth className="text-smoke hover:text-mist">
                    Project Settings
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
