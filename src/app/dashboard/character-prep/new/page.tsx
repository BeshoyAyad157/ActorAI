'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useCharacterJourney, STAGES } from '@/modules/character-prep/hooks/useCharacterJourney'
import { JourneyTimeline } from '@/modules/character-prep/components/JourneyTimeline'
import { StageCard } from '@/modules/character-prep/components/StageCard'
import { Card } from '@/shared/components/ui/Card'
import { Input } from '@/shared/components/ui/Input'
import { Button } from '@/shared/components/ui/Button'

export default function NewCharacterPage() {
  const { t, isRTL } = useTranslation()
  const router = useRouter()
  const projectId = `temp-proj-${Date.now()}` // In a real app, this might come from URL or selection
  
  const {
    characterName, setCharacterName,
    scriptTitle, setScriptTitle,
    currentStage, currentStageIndex,
    answers, updateAnswer,
    isStreaming, error, text,
    generateAIResponse,
    nextStage, prevStage
  } = useCharacterJourney(projectId)

  const [isStarted, setIsStarted] = useState(false)

  if (!isStarted) {
    return (
      <div className="max-w-xl mx-auto pt-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl text-ivory mb-4">{t('characterPrep.title')}</h1>
          <p className="text-mist text-lg">{t('characterPrep.subtitle')}</p>
        </div>

        <Card animate padding="lg">
          <h2 className="text-xl text-ivory mb-6 font-medium">{t('characterPrep.newCharacter')}</h2>
          <div className="space-y-4 mb-8">
            <Input
              label={t('characterPrep.characterName')}
              placeholder="e.g. Hamlet"
              value={characterName}
              onChange={(e) => setCharacterName(e.target.value)}
            />
            <Input
              label={t('characterPrep.scriptTitle')}
              placeholder="e.g. Hamlet by Shakespeare"
              value={scriptTitle}
              onChange={(e) => setScriptTitle(e.target.value)}
            />
          </div>
          <Button
            variant="primary"
            fullWidth
            onClick={() => setIsStarted(true)}
            disabled={!characterName || !scriptTitle}
            rightIcon={isRTL ? <ArrowLeft size={18}/> : <ArrowRight size={18}/>}
          >
            Start Journey
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="mb-12">
        <h1 className="font-display text-3xl text-ivory mb-2">{characterName}</h1>
        <p className="text-mist">{scriptTitle}</p>
      </div>

      <JourneyTimeline stages={STAGES} currentIndex={currentStageIndex} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <StageCard
            stage={currentStage}
            value={answers[currentStage]}
            onChange={updateAnswer}
            onNext={nextStage}
            onPrev={prevStage}
            onGenerateAI={generateAIResponse}
            isFirst={currentStageIndex === 0}
            isLast={currentStageIndex === STAGES.length - 1}
            isStreaming={isStreaming}
            aiText={text}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
