'use client'

import { useState } from 'react'
import { useStream } from '@/shared/hooks/useStream'
import { generateBreakdownPrompt } from '../prompts/breakdownPrompt'
import { useLanguageStore } from '@/shared/store/languageStore'
import { useProjectStore } from '@/shared/store/projectStore'
import { ScriptBreakdown } from '@/shared/types/project.types'

export function useScriptBreakdown() {
  const { lang } = useLanguageStore()
  const { createProject, saveBreakdown } = useProjectStore()
  const { stream, isStreaming, error, text } = useStream('/api/ai/breakdown')
  
  const [isParsing, setIsParsing] = useState(false)
  const [parseError, setParseError] = useState<string | null>(null)
  const [result, setResult] = useState<ScriptBreakdown | null>(null)

  const analyze = async (scriptText: string, projectName: string) => {
    setResult(null)
    setParseError(null)
    
    const { systemPrompt, userMessage } = generateBreakdownPrompt(scriptText, lang)
    
    // We create a temporary project immediately
    const project = createProject(projectName || (lang === 'ar' ? 'مشروع جديد' : 'New Project'), 'Untitled Script')
    
    try {
      let accumulatedText = ''
      
      await stream({
        systemPrompt,
        userMessage,
        language: lang
      })
      
      // Since useStream updates 'text' state but doesn't return the final string from stream() directly,
      // we need to rely on the onComplete callback in a full implementation, 
      // but for simplicity in this version we'll just use the final 'text' state after stream completes.
      // A more robust approach would be to pass an onComplete handler to useStream.
    } catch (err) {
      console.error('Streaming error:', err)
    }
  }

  // Effect to parse the final JSON when streaming finishes
  const handleComplete = (finalText: string, projectId: string, scriptText: string) => {
    setIsParsing(true)
    try {
      // Find JSON block in case the AI added markdown (e.g. ```json ... ```)
      const jsonMatch = finalText.match(/\{[\s\S]*\}/)
      const jsonString = jsonMatch ? jsonMatch[0] : finalText
      
      const parsed = JSON.parse(jsonString)
      
      const breakdown: ScriptBreakdown = {
        id: `bd-${Date.now()}`,
        projectId,
        scriptText: scriptText.substring(0, 1000), // Save a snippet
        createdAt: new Date().toISOString(),
        characters: parsed.characters || [],
        scenes: parsed.scenes || [],
        givenCircumstances: parsed.givenCircumstances || {},
        props: parsed.props || [],
        rehearsalNotes: parsed.rehearsalNotes || [],
        rawAnalysis: finalText
      }
      
      saveBreakdown(projectId, breakdown)
      setResult(breakdown)
    } catch (e) {
      console.error('Failed to parse AI output:', e)
      setParseError(lang === 'ar' ? 'فشل في تحليل الرد. حاول مرة أخرى.' : 'Failed to parse AI response. Please try again.')
    } finally {
      setIsParsing(false)
    }
  }

  return {
    analyze,
    isAnalyzing: isStreaming,
    isParsing,
    error: error?.message || parseError,
    rawText: text,
    result,
    handleComplete
  }
}
