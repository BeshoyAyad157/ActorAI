'use client'

import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Textarea } from '@/shared/components/ui/Input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { LifeStage } from '../prompts/historyPrompt'

interface StageCardProps {
  stage: LifeStage
  value: string
  onChange: (val: string) => void
  onNext: () => void
  onPrev: () => void
  onGenerateAI: () => void
  isFirst: boolean
  isLast: boolean
  isStreaming: boolean
  aiText: string
}

export function StageCard({
  stage, value, onChange, onNext, onPrev, onGenerateAI, isFirst, isLast, isStreaming, aiText
}: StageCardProps) {
  const { t, isRTL } = useTranslation()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Actor Input */}
      <Card className="flex flex-col">
        <h3 className="font-display text-2xl text-ivory mb-2">
          {t(`characterPrep.stages.${stage}`)}
        </h3>
        <p className="text-mist mb-6">Write your thoughts or let AI guide you.</p>
        
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Start typing your character's history here..."
          className="flex-1 min-h-[300px] mb-6 font-serif text-lg leading-relaxed"
        />

        <div className="flex justify-between items-center mt-auto">
          <Button variant="ghost" onClick={onPrev} disabled={isFirst} leftIcon={isRTL ? <ArrowRight size={16}/> : <ArrowLeft size={16}/>}>
            {t('common.back')}
          </Button>
          <Button variant="primary" onClick={onNext} rightIcon={isRTL ? <ArrowLeft size={16}/> : <ArrowRight size={16}/>}>
            {isLast ? t('common.done') : t('common.next')}
          </Button>
        </div>
      </Card>

      {/* AI Guide */}
      <Card className="bg-void/80 border-gold/20 flex flex-col relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Sparkles size={120} className="text-gold" />
        </div>
        
        <div className="flex items-center gap-2 mb-6">
          <Sparkles size={18} className="text-gold" />
          <h3 className="font-medium text-gold">{t('characterPrep.aiGuide')}</h3>
        </div>

        <div className="flex-1 overflow-y-auto mb-6 custom-scrollbar pe-2">
          {aiText ? (
            <div className="p-4 bg-surface/50 rounded-lg border border-border">
              <p className="text-mist font-serif text-lg leading-relaxed whitespace-pre-wrap">
                {aiText}
                {isStreaming && <span className="streaming-cursor" />}
              </p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-border rounded-lg">
              <Sparkles size={24} className="text-smoke mb-4" />
              <p className="text-mist mb-4 max-w-sm">
                Stuck? AI can generate a deep psychological profile for this stage based on what you've written so far.
              </p>
            </div>
          )}
        </div>

        <Button
          variant="secondary"
          className="w-full mt-auto border-gold/30 hover:border-gold hover:text-gold"
          onClick={onGenerateAI}
          isLoading={isStreaming}
          leftIcon={<Sparkles size={16} />}
        >
          {isStreaming ? t('characterPrep.aiThinking') : t('characterPrep.generateWithAI')}
        </Button>
        
        {aiText && !isStreaming && (
          <Button 
            variant="ghost" 
            className="w-full mt-2 text-gold-dim hover:text-gold"
            onClick={() => onChange(value ? value + '\n\n' + aiText : aiText)}
          >
            Apply to my notes
          </Button>
        )}
      </Card>
    </div>
  )
}
