'use client'

import { motion } from 'framer-motion'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useSceneSession } from '@/modules/scene-partner/hooks/useSceneSession'
import { SceneSetup } from '@/modules/scene-partner/components/SceneSetup'
import { RehearsalStage } from '@/modules/scene-partner/components/RehearsalStage'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { RotateCcw } from 'lucide-react'

export default function ScenePartnerPage() {
  const { t } = useTranslation()
  const projectId = `temp-proj-${Date.now()}` // Normally from URL context
  
  const {
    isSessionActive,
    messages,
    feedback,
    isTyping,
    startSession,
    sendMessage,
    endSession,
    userCharacter
  } = useSceneSession(projectId)

  if (feedback) {
    return (
      <div className="max-w-3xl mx-auto py-8">
        <h2 className="font-display text-3xl text-ivory mb-8 text-center">{t('scenePartner.feedback.title')}</h2>
        
        <div className="space-y-6">
          <Card className="border-gold/20">
            <h3 className="text-gold font-medium mb-2 uppercase tracking-wider text-sm">{t('scenePartner.feedback.pacing')}</h3>
            <p className="text-mist">{feedback.pacing || feedback.overallNote}</p>
          </Card>
          
          {feedback.emotionalConsistency && (
            <Card>
              <h3 className="text-mist font-medium mb-2 uppercase tracking-wider text-sm">{t('scenePartner.feedback.emotionalConsistency')}</h3>
              <p className="text-ivory">{feedback.emotionalConsistency}</p>
            </Card>
          )}

          {feedback.subtextMoments && feedback.subtextMoments.length > 0 && (
            <Card>
              <h3 className="text-mist font-medium mb-4 uppercase tracking-wider text-sm">{t('scenePartner.feedback.subtextMoments')}</h3>
              <ul className="space-y-2">
                {feedback.subtextMoments.map((note: string, i: number) => (
                  <li key={i} className="flex gap-2 text-ivory">
                    <span className="text-gold mt-1">•</span> {note}
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <div className="flex justify-center mt-8 pt-8 border-t border-border">
            <Button variant="primary" onClick={() => window.location.reload()} leftIcon={<RotateCcw size={16} />}>
              New Session
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (isSessionActive) {
    return (
      <RehearsalStage
        messages={messages}
        onSendMessage={sendMessage}
        onEndSession={endSession}
        isTyping={isTyping}
        userCharacter={userCharacter}
      />
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto pt-8 mb-12">
        <h1 className="font-display text-4xl text-ivory mb-4">{t('scenePartner.title')}</h1>
        <p className="text-mist text-lg">{t('scenePartner.subtitle')}</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <SceneSetup onStart={startSession} />
      </motion.div>
    </div>
  )
}
