import { NextRequest } from 'next/server'
import { getGroqProvider } from '@/shared/lib/ai/GroqProvider'

export const maxDuration = 60

export async function POST(req: NextRequest) {
  try {
    const { systemPrompt, userMessage, language } = await req.json()

    if (!systemPrompt || !userMessage) {
      return new Response('Missing prompts', { status: 400 })
    }

    const provider = getGroqProvider()
    
    const stream = provider.stream([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ], {
      temperature: 0.7, 
      maxTokens: 2000
    })

    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        try {
          const reader = stream.getReader()
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            if (value) {
              controller.enqueue(encoder.encode(value))
            }
          }
          controller.close()
        } catch (err) {
          controller.error(err)
        }
      }
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    console.error('Character AI Error:', error)
    return new Response(JSON.stringify({ error: 'Failed to process character' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
