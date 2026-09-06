'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { useScriptBreakdown } from '@/modules/script-breakdown/hooks/useScriptBreakdown'
import { ScriptInput } from '@/modules/script-breakdown/components/ScriptInput'
import { BreakdownResult } from '@/modules/script-breakdown/components/BreakdownResult'
import { Card } from '@/shared/components/ui/Card'
import { SkeletonText } from '@/shared/components/ui/Skeleton'
import { Button } from '@/shared/components/ui/Button'

export default function ScriptBreakdownPage() {
  const { t } = useTranslation()
  const { analyze, isAnalyzing, isParsing, error, rawText, result, handleComplete } = useScriptBreakdown()
  
  // Auto-parse when stream ends
  const prevStreaming = useRef(isAnalyzing)
  const currentProjectId = useRef(`temp-${Date.now()}`)
  const currentScript = useRef('')

  const handleAnalyze = (text: string, projectName: string) => {
    currentScript.current = text
    analyze(text, projectName)
  }

  useEffect(() => {
    if (prevStreaming.current && !isAnalyzing && rawText) {
      // Stream just finished
      handleComplete(rawText, currentProjectId.current, currentScript.current)
    }
    prevStreaming.current = isAnalyzing
  }, [isAnalyzing, rawText, handleComplete])

  if (result) {
    return <BreakdownResult breakdown={result} />
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto pt-8 mb-12">
        <h1 className="font-display text-4xl text-ivory mb-4">{t('scriptBreakdown.title')}</h1>
        <p className="text-mist text-lg">{t('scriptBreakdown.subtitle')}</p>
      </div>

      {!isAnalyzing && !isParsing && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <ScriptInput onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        </motion.div>
      )}

      {(isAnalyzing || isParsing) && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <div className="inline-block p-3 rounded-full bg-gold/10 text-gold mb-4 relative">
              <div className="absolute inset-0 border border-gold/30 rounded-full animate-ping" />
              <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
            <h3 className="text-xl font-display text-ivory">
              {isParsing ? 'Structuring output...' : 'AI is analyzing the script...'}
            </h3>
            <p className="text-mist mt-2">This may take a minute depending on the script length.</p>
          </div>

          <Card className="border-gold/20 bg-gold-subtle/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent animate-shimmer" />
            
            {rawText ? (
              <pre className="font-mono text-sm text-mist whitespace-pre-wrap max-h-[400px] overflow-y-auto custom-scrollbar p-2">
                {rawText}
                {isAnalyzing && <span className="streaming-cursor" />}
              </pre>
            ) : (
              <div className="space-y-6 p-2 opacity-50">
                <SkeletonText lines={3} />
                <SkeletonText lines={2} />
              </div>
            )}
          </Card>
        </motion.div>
      )}

      {error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
          <Card className="border-crimson/30 bg-crimson/10 text-center py-8">
            <p className="text-red-400 mb-4">{error}</p>
            <Button variant="secondary" onClick={() => window.location.reload()}>Try Again</Button>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
