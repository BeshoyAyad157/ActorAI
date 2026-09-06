'use client'

import { useState } from 'react'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Input, Textarea } from '@/shared/components/ui/Input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { CharacterRole, EmotionState } from '@/shared/types/project.types'

const EMOTIONS: EmotionState[] = [
  'angry', 'sad', 'sarcastic', 'nervous', 'cold',
  'loving', 'desperate', 'manipulative', 'joyful', 'broken'
]

interface SceneSetupProps {
  onStart: (sceneText: string, userCharacter: string, otherCharacters: CharacterRole[]) => void
}

export function SceneSetup({ onStart }: SceneSetupProps) {
  const { t } = useTranslation()
  const [sceneText, setSceneText] = useState('')
  const [userCharacter, setUserCharacter] = useState('')
  const [otherCharacters, setOtherCharacters] = useState<CharacterRole[]>([{ name: '', emotion: 'angry' }])

  const handleAddCharacter = () => {
    setOtherCharacters([...otherCharacters, { name: '', emotion: 'angry' }])
  }

  const handleCharacterChange = (index: number, field: keyof CharacterRole, value: string) => {
    const updated = [...otherCharacters]
    updated[index] = { ...updated[index], [field]: value } as CharacterRole
    setOtherCharacters(updated)
  }

  const handleRemoveCharacter = (index: number) => {
    setOtherCharacters(otherCharacters.filter((_, i) => i !== index))
  }

  const isValid = sceneText.trim().length > 10 && userCharacter.trim() !== '' && otherCharacters.every(c => c.name.trim() !== '')

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card padding="lg">
        <h2 className="font-display text-2xl text-ivory mb-6">{t('scenePartner.setup.title')}</h2>
        
        <div className="space-y-6">
          <Textarea
            label={t('scenePartner.setup.uploadScene')}
            placeholder="Paste your scene text here..."
            value={sceneText}
            onChange={(e) => setSceneText(e.target.value)}
            className="h-48"
          />

          <Input
            label={t('scenePartner.setup.yourCharacter')}
            placeholder="e.g. Romeo"
            value={userCharacter}
            onChange={(e) => setUserCharacter(e.target.value)}
          />

          <div className="space-y-4">
            <label className="label">{t('scenePartner.setup.otherCharacters')}</label>
            {otherCharacters.map((char, index) => (
              <div key={index} className="flex gap-4 items-start">
                <Input
                  placeholder="Character name"
                  value={char.name}
                  onChange={(e) => handleCharacterChange(index, 'name', e.target.value)}
                  className="flex-1"
                />
                <select
                  className="input flex-1"
                  value={char.emotion}
                  onChange={(e) => handleCharacterChange(index, 'emotion', e.target.value)}
                >
                  {EMOTIONS.map(e => (
                    <option key={e} value={e}>{t(`scenePartner.emotions.${e}`)}</option>
                  ))}
                </select>
                {otherCharacters.length > 1 && (
                  <Button variant="ghost" onClick={() => handleRemoveCharacter(index)} className="text-red-400">
                    ✕
                  </Button>
                )}
              </div>
            ))}
            <Button variant="ghost" onClick={handleAddCharacter} className="text-gold">+ Add Character</Button>
          </div>

          <div className="pt-4 flex justify-end">
            <Button
              variant="primary"
              size="lg"
              disabled={!isValid}
              onClick={() => onStart(sceneText, userCharacter, otherCharacters)}
            >
              {t('scenePartner.setup.startRehearsal')}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
