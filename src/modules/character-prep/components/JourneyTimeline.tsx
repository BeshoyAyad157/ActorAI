'use client'

import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { LifeStage } from '../prompts/historyPrompt'

interface JourneyTimelineProps {
  stages: LifeStage[]
  currentIndex: number
}

export function JourneyTimeline({ stages, currentIndex }: JourneyTimelineProps) {
  const { t } = useTranslation()

  return (
    <div className="relative mb-12">
      <div className="absolute top-1/2 left-0 w-full h-0.5 bg-surface -translate-y-1/2 z-0" />
      <motion.div 
        className="absolute top-1/2 left-0 h-0.5 bg-gold -translate-y-1/2 z-0"
        initial={{ width: 0 }}
        animate={{ width: `${(currentIndex / (stages.length - 1)) * 100}%` }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />
      
      <div className="relative z-10 flex justify-between">
        {stages.map((stage, i) => {
          const isPast = i < currentIndex
          const isActive = i === currentIndex
          
          return (
            <div key={stage} className="flex flex-col items-center gap-2">
              <motion.div
                animate={{
                  scale: isActive ? 1.2 : 1,
                  backgroundColor: isActive || isPast ? '#C9A84C' : '#1A1A1A',
                  borderColor: isActive || isPast ? '#C9A84C' : '#2A2A2A',
                }}
                className={clsx(
                  "w-4 h-4 rounded-full border-2 transition-colors duration-300",
                  isActive && "shadow-[0_0_12px_rgba(201,168,76,0.6)]"
                )}
              />
              <span className={clsx(
                "text-xs font-medium hidden md:block absolute top-6 whitespace-nowrap",
                isActive ? "text-gold" : isPast ? "text-mist" : "text-smoke"
              )}>
                {t(`characterPrep.stages.${stage}`)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
