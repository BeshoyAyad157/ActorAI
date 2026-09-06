'use client'

import { useState, useRef, useEffect } from 'react'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Input } from '@/shared/components/ui/Input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { RehearsalMessage } from '@/shared/types/project.types'
import { motion } from 'framer-motion'
import { Send, UserCircle, Bot } from 'lucide-react'

interface RehearsalStageProps {
  messages: RehearsalMessage[]
  onSendMessage: (text: string) => void
  onEndSession: () => void
  isTyping: boolean
  userCharacter: string
}

export function RehearsalStage({ messages, onSendMessage, onEndSession, isTyping, userCharacter }: RehearsalStageProps) {
  const { t } = useTranslation()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isTyping) {
      onSendMessage(input)
      setInput('')
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-12rem)]">
      <Card className="flex-1 flex flex-col overflow-hidden p-0 border-gold/20">
        <div className="flex justify-between items-center p-4 border-b border-border bg-void">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-medium text-ivory">Live Rehearsal</span>
          </div>
          <Button variant="ghost" size="sm" onClick={onEndSession} className="text-mist hover:text-red-400">
            {t('scenePartner.rehearsal.endSession')}
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface/50 via-obsidian to-obsidian">
          {messages.map((msg) => {
            const isUser = msg.role === 'user'
            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id}
                className={`flex gap-4 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isUser ? 'bg-gold-subtle text-gold border border-gold/20' : 'bg-surface border border-border text-mist'}`}>
                  {isUser ? <UserCircle size={20} /> : <Bot size={20} />}
                </div>
                <div className={`max-w-[75%] ${isUser ? 'text-right' : 'text-left'}`}>
                  <span className="text-xs font-mono text-smoke mb-1 block uppercase tracking-wider">{msg.character}</span>
                  <div className={`p-4 rounded-2xl ${isUser ? 'bg-gold/10 text-ivory border border-gold/20 rounded-tr-sm' : 'bg-surface text-mist border border-border rounded-tl-sm'}`}>
                    <p className="font-serif text-lg leading-relaxed">{msg.content}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-surface border border-border text-mist">
                <Bot size={20} />
              </div>
              <div className="max-w-[75%]">
                <div className="p-4 rounded-2xl bg-surface border border-border rounded-tl-sm flex items-center gap-1.5 h-[60px]">
                  <div className="w-2 h-2 rounded-full bg-mist animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-mist animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-mist animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-void border-t border-border">
          <form onSubmit={handleSubmit} className="flex gap-4 items-center">
            <span className="hidden sm:inline-block text-sm font-mono text-gold uppercase tracking-wider px-2">
              {userCharacter}:
            </span>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('scenePartner.rehearsal.yourLine')}
              disabled={isTyping}
              className="flex-1 bg-surface"
              autoFocus
            />
            <Button type="submit" variant="primary" disabled={!input.trim() || isTyping} rightIcon={<Send size={16} />}>
              <span className="hidden sm:inline">{t('scenePartner.rehearsal.sendLine')}</span>
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
