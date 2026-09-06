import { NextRequest } from 'next/server'
import { getGroqProvider } from '@/shared/lib/ai/GroqProvider'

export const maxDuration = 60 // Allows longer execution time for Vercel/Next.js

export async function POST(req: NextRequest) {
  try {
    const { systemPrompt, userMessage, language } = await req.json()

    if (!systemPrompt || !userMessage) {
      return new Response('Missing prompts', { status: 400 })
    }

    const provider = getGroqProvider()
    
    // We use stream() to keep the connection alive, but for JSON output, 
    // it's often better to wait for the full response to parse it properly on the client.
    // Here we'll stream it, and the client will accumulate and try to parse the JSON.
    const stream = provider.stream([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ], {
      // Force JSON mode if the model supports it, but Groq Llama 3 handles it well with prompts
      temperature: 0.2, 
      maxTokens: 8000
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
    console.error('Breakdown AI Error:', error)
    return new Response(JSON.stringify({ error: 'Failed to process script' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
