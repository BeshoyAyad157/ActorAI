'use client'

import { Users, FileText, Settings, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import { Card } from '@/shared/components/ui/Card'
import { Badge } from '@/shared/components/ui/Badge'
import { Tabs } from '@/shared/components/ui/Tabs'
import { useTranslation } from '@/shared/hooks/useTranslation'
import type { ScriptBreakdown } from '@/shared/types/project.types'
import { Button } from '@/shared/components/ui/Button'

interface BreakdownResultProps {
  breakdown: ScriptBreakdown
}

export function BreakdownResult({ breakdown }: BreakdownResultProps) {
  const { t, isRTL } = useTranslation()

  const tabs = [
    { id: 'characters', label: t('scriptBreakdown.tabs.characters'), icon: <Users size={16} /> },
    { id: 'scenes', label: t('scriptBreakdown.tabs.scenes'), icon: <FileText size={16} /> },
    { id: 'analysis', label: t('scriptBreakdown.tabs.analysis'), icon: <Settings size={16} /> },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-display text-3xl text-ivory mb-2">{t('scriptBreakdown.title')}</h2>
          <p className="text-mist">Analysis complete. Your breakdown is ready.</p>
        </div>
        <Button variant="secondary" leftIcon={<Download size={16} />}>
          {t('scriptBreakdown.tabs.export')}
        </Button>
      </div>

      <Tabs tabs={tabs}>
        {(activeTab) => (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6"
          >
            {activeTab === 'characters' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {breakdown.characters.map((char, i) => (
                  <Card key={i} className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-display text-xl text-gold">{char.name}</h3>
                      <Badge variant="mist">{char.role}</Badge>
                    </div>
                    <p className="text-ivory mb-4 text-sm leading-relaxed">{char.description}</p>
                    <div className="mt-auto">
                      <p className="text-xs text-smoke font-medium uppercase tracking-wider mb-2">Objective</p>
                      <p className="text-sm text-mist bg-void p-3 rounded-lg border border-border">{char.objective}</p>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'scenes' && (
              <div className="space-y-6">
                {breakdown.scenes.map((scene, i) => (
                  <Card key={i} className="border-s-4 border-s-gold">
                    <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
                      <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center font-mono text-mist">
                        {scene.number}
                      </div>
                      <div>
                        <h3 className="font-display text-lg text-ivory">{scene.title}</h3>
                        <p className="text-sm text-smoke">Characters: {scene.characters.join(', ')}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs text-smoke font-medium uppercase tracking-wider mb-1">Objective</p>
                        <p className="text-sm text-mist">{scene.objective}</p>
                      </div>
                      <div>
                        <p className="text-xs text-smoke font-medium uppercase tracking-wider mb-1">Conflict</p>
                        <p className="text-sm text-mist">{scene.conflict}</p>
                      </div>
                      <div>
                        <p className="text-xs text-smoke font-medium uppercase tracking-wider mb-1">Emotional Beat</p>
                        <p className="text-sm text-mist">{scene.emotionalBeat}</p>
                      </div>
                      <div>
                        <p className="text-xs text-smoke font-medium uppercase tracking-wider mb-1">Subtext</p>
                        <p className="text-sm text-mist italic opacity-80">{scene.subtext}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'analysis' && (
              <div className="space-y-6">
                <Card>
                  <h3 className="font-display text-xl text-ivory mb-4 border-b border-border pb-4">
                    {t('scriptBreakdown.analysis.givenCircumstances')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(breakdown.givenCircumstances).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-smoke font-medium uppercase tracking-wider mb-1">
                          {t(`scriptBreakdown.analysis.${key.toLowerCase()}`)}
                        </p>
                        <p className="text-sm text-mist">{value}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <h3 className="font-display text-lg text-ivory mb-4">{t('scriptBreakdown.analysis.props')}</h3>
                    <ul className="space-y-2">
                      {breakdown.props.map((prop, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-mist">
                          <span className="text-gold mt-1">•</span> {prop}
                        </li>
                      ))}
                    </ul>
                  </Card>
                  <Card>
                    <h3 className="font-display text-lg text-ivory mb-4">{t('scriptBreakdown.analysis.rehearsalNotes')}</h3>
                    <ul className="space-y-2">
                      {breakdown.rehearsalNotes.map((note, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-mist">
                          <span className="text-gold mt-1">•</span> {note}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </Tabs>
    </div>
  )
}
