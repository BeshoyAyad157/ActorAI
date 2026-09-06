'use client'

import { useState } from 'react'
import { useStream } from '@/shared/hooks/useStream'
import { generateScenePartnerSystemPrompt, generateFeedbackPrompt } from '../prompts/scenePartnerPrompt'
import { useLanguageStore } from '@/shared/store/languageStore'
import { useProjectStore } from '@/shared/store/projectStore'
import { CharacterRole, RehearsalMessage, SessionFeedback } from '@/shared/types/project.types'

export function useSceneSession(projectId: string) {
  const { lang } = useLanguageStore()
  const { saveSession } = useProjectStore()
  
  const [sceneText, setSceneText] = useState('')
  const [userCharacter, setUserCharacter] = useState('')
  const [otherCharacters, setOtherCharacters] = useState<CharacterRole[]>([])
  
  const [messages, setMessages] = useState<RehearsalMessage[]>([])
  const [feedback, setFeedback] = useState<SessionFeedback | null>(null)
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [startTime, setStartTime] = useState<number>(0)

  // We use standard fetch for simple chat endpoints instead of useStream for easier message history management in this phase
  const [isTyping, setIsTyping] = useState(false)

  const startSession = (text: string, userChar: string, others: CharacterRole[]) => {
    setSceneText(text)
    setUserCharacter(userChar)
    setOtherCharacters(others)
    setMessages([])
    setFeedback(null)
    setIsSessionActive(true)
    setStartTime(Date.now())
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const newUserMsg: RehearsalMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      character: userCharacter,
      content,
      timestamp: new Date().toISOString()
    }

    const updatedMessages = [...messages, newUserMsg]
    setMessages(updatedMessages)
    setIsTyping(true)

    const systemPrompt = generateScenePartnerSystemPrompt(sceneText, userCharacter, otherCharacters, lang)

    try {
      // For chat, we send the whole history
      const apiMessages = updatedMessages.map(m => ({
        role: m.role,
        content: `${m.character}: ${m.content}`
      }))

      const res = await fetch('/api/ai/scene-partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, messages: apiMessages, language: lang })
      })

      if (!res.ok) throw new Error('Failed to get response')

      const data = await res.json()
      
      // Parse AI response (format should be "CharacterName: Line")
      const aiContent = data.content || ''
      const parts = aiContent.split(':')
      let charName = otherCharacters[0]?.name || 'AI'
      let charText = aiContent

      if (parts.length > 1) {
        charName = parts[0].trim()
        charText = parts.slice(1).join(':').trim()
      }

      setMessages(prev => [...prev, {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        character: charName,
        content: charText,
        timestamp: new Date().toISOString()
      }])

    } catch (err) {
      console.error(err)
      // Basic error handling for Phase 1
    } finally {
      setIsTyping(false)
    }
  }

  const endSession = async () => {
    setIsSessionActive(false)
    const duration = Math.floor((Date.now() - startTime) / 1000)

    // Generate feedback
    setIsTyping(true) // Reusing loading state
    try {
      const { systemPrompt, userMessage } = generateFeedbackPrompt(messages, lang)
      
      const res = await fetch('/api/ai/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, userMessage, language: lang })
      })

      if (res.ok) {
        const data = await res.json()
        setFeedback(data)
        
        // Save session
        saveSession(projectId, {
          id: `session-${Date.now()}`,
          projectId,
          sceneText,
          userCharacter,
          otherCharacters,
          messages,
          feedback: data,
          createdAt: new Date().toISOString(),
          duration
        })
      }
    } catch (err) {
      console.error('Failed to get feedback', err)
    } finally {
      setIsTyping(false)
    }
  }

  return {
    isSessionActive,
    messages,
    feedback,
    isTyping,
    startSession,
    sendMessage,
    endSession,
    userCharacter
  }
}
