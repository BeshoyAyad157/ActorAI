'use client'

import { useState, useCallback, useRef } from 'react'

interface UseStreamOptions {
  onChunk?: (chunk: string) => void
  onComplete?: (fullText: string) => void
  onError?: (error: Error) => void
}

export function useStream(endpoint: string, options: UseStreamOptions = {}) {
  const [text, setText] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const stream = useCallback(async (body: Record<string, unknown>) => {
    // Cancel any existing stream
    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    setIsStreaming(true)
    setError(null)
    setText('')
    
    let fullText = ''

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      if (!response.body) {
        throw new Error('No response body')
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        fullText += chunk
        setText(fullText)
        options.onChunk?.(chunk)
      }

      options.onComplete?.(fullText)
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return
      const error = err instanceof Error ? err : new Error('Stream failed')
      setError(error)
      options.onError?.(error)
    } finally {
      setIsStreaming(false)
    }
  }, [endpoint, options])

  const abort = useCallback(() => {
    abortControllerRef.current?.abort()
    setIsStreaming(false)
  }, [])

  const reset = useCallback(() => {
    setText('')
    setError(null)
  }, [])

  return { text, isStreaming, error, stream, abort, reset }
}
