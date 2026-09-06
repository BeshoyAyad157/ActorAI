'use client'

import { useState } from 'react'
import { useStream } from '@/shared/hooks/useStream'
import { generateStagePrompt, LifeStage } from '../prompts/historyPrompt'
import { useLanguageStore } from '@/shared/store/languageStore'
import { useProjectStore } from '@/shared/store/projectStore'
import { CharacterDossier } from '@/shared/types/project.types'
import { useRouter } from 'next/navigation'

export const STAGES: LifeStage[] = ['preBirth', 'childhood', 'schoolLife', 'adolescence', 'earlyAdulthood', 'maturity', 'animal']

export function useCharacterJourney(projectId: string) {
  const { lang } = useLanguageStore()
  const { saveCharacter } = useProjectStore()
  const router = useRouter()
  const { stream, isStreaming, error, text } = useStream('/api/ai/character')
  
  const [characterName, setCharacterName] = useState('')
  const [scriptTitle, setScriptTitle] = useState('')
  const [currentStageIndex, setCurrentStageIndex] = useState(0)
  
  const [answers, setAnswers] = useState<Record<string, string>>({
    preBirth: '',
    childhood: '',
    schoolLife: '',
    adolescence: '',
    earlyAdulthood: '',
    maturity: '',
    animal: ''
  })

  const currentStage = STAGES[currentStageIndex]

  const updateAnswer = (val: string) => {
    setAnswers(prev => ({ ...prev, [currentStage]: val }))
  }

  const generateAIResponse = async () => {
    if (!characterName || !scriptTitle) return

    // Get previous answers for context
    const previousAnswers: Record<string, string> = {}
    for (let i = 0; i < currentStageIndex; i++) {
      const stage = STAGES[i]
      if (answers[stage]) previousAnswers[stage] = answers[stage]
    }

    const { systemPrompt, userMessage } = generateStagePrompt(currentStage, characterName, scriptTitle, previousAnswers, lang)
    
    try {
      await stream({ systemPrompt, userMessage, language: lang })
      // Note: text is updated incrementally by useStream
      // We should ideally append it, but we'll let the user decide to apply it via a button
    } catch (err) {
      console.error(err)
    }
  }

  const nextStage = () => {
    if (currentStageIndex < STAGES.length - 1) {
      setCurrentStageIndex(prev => prev + 1)
    } else {
      finishJourney()
    }
  }

  const prevStage = () => {
    if (currentStageIndex > 0) {
      setCurrentStageIndex(prev => prev - 1)
    }
  }

  const finishJourney = () => {
    const newChar: CharacterDossier = {
      id: `char-${Date.now()}`,
      projectId,
      characterName,
      scriptTitle,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lifeStages: answers as any,
      physicalDimension: { clothing: '', walk: '', speech: '', gestures: '', spaceOccupation: '', tensionAreas: '' },
      socialDimension: { relationships: '', behaviorVariations: '', powerDynamics: '', socialMasks: '', socialEntryExit: '' },
      psychologicalDimension: { coreWound: '', deepestFear: '', deepestDesire: '', defenseMechanisms: '', selfDeception: '', identityGap: '', personalityType: '' },
      animalArchetype: null,
      userNotes: {},
      completedStages: STAGES
    }
    
    saveCharacter(projectId, newChar)
    router.push(`/dashboard/rehearsal/${projectId}`)
  }

  return {
    characterName, setCharacterName,
    scriptTitle, setScriptTitle,
    currentStage, currentStageIndex,
    answers, updateAnswer,
    isStreaming, error, text,
    generateAIResponse,
    nextStage, prevStage,
    isComplete: currentStageIndex === STAGES.length - 1
  }
}
