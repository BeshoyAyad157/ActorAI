'use client'

import { useState } from 'react'
import { FileText, Upload } from 'lucide-react'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Textarea, Input } from '@/shared/components/ui/Input'
import { useTranslation } from '@/shared/hooks/useTranslation'
import { clsx } from 'clsx'

interface ScriptInputProps {
  onAnalyze: (text: string, projectName: string) => void
  isAnalyzing: boolean
}

export function ScriptInput({ onAnalyze, isAnalyzing }: ScriptInputProps) {
  const { t } = useTranslation()
  const [text, setText] = useState('')
  const [projectName, setProjectName] = useState('')
  const [isDragging, setIsDragging] = useState(false)

  const handleSubmit = () => {
    if (text.trim().length > 50) {
      onAnalyze(text, projectName)
    }
  }

  // Future phase: Actual PDF parsing
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // alert('PDF upload will be enabled in Phase 2. For now, please paste text.')
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Card
        className={clsx(
          'transition-colors duration-300',
          isDragging ? 'border-gold bg-gold/5' : 'border-border'
        )}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center border-2 border-dashed border-border rounded-lg mb-6 bg-void/50">
          <div className="w-12 h-12 rounded-full bg-surface border border-border flex items-center justify-center mb-4 text-smoke">
            <Upload size={24} />
          </div>
          <h3 className="text-ivory font-medium mb-1">{t('scriptBreakdown.uploadButton')}</h3>
          <p className="text-sm text-mist max-w-md">
            Drag and drop a PDF or DOCX file here (Coming soon in Phase 2). For now, please paste your script text below.
          </p>
        </div>

        <div className="space-y-4">
          <Input
            placeholder="Project / Play Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <Textarea
            placeholder={t('scriptBreakdown.inputPlaceholder')}
            className="min-h-[300px] font-mono text-sm"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            variant="primary"
            size="lg"
            onClick={handleSubmit}
            isLoading={isAnalyzing}
            disabled={text.length < 50}
            leftIcon={<FileText size={18} />}
          >
            {isAnalyzing ? t('scriptBreakdown.analyzing') : t('scriptBreakdown.analyzeButton')}
          </Button>
        </div>
      </Card>
    </div>
  )
}
