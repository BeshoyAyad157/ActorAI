import { NextRequest } from 'next/server'
import { getGroqProvider } from '@/shared/lib/ai/GroqProvider'

export async function POST(req: NextRequest) {
  try {
    const { systemPrompt, messages, language } = await req.json()

    const provider = getGroqProvider()
    
    // We use complete() instead of stream() here for simple request/response
    // in the chat UI to make history management easier in Phase 1
    const response = await provider.complete([
      { role: 'system', content: systemPrompt },
      ...messages.map((m: any) => ({ role: m.role, content: m.content }))
    ], {
      temperature: 0.8, 
      maxTokens: 500
    })

    return new Response(JSON.stringify({ content: response.content }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Scene Partner AI Error:', error)
    return new Response(JSON.stringify({ error: 'Failed to process line' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
