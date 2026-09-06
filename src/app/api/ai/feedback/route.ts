import { NextRequest } from 'next/server'
import { getGroqProvider } from '@/shared/lib/ai/GroqProvider'

export async function POST(req: NextRequest) {
  try {
    const { systemPrompt, userMessage, language } = await req.json()

    const provider = getGroqProvider()
    
    const response = await provider.complete([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage }
    ], {
      temperature: 0.3, // Lower temperature for more structured feedback 
      maxTokens: 1000
    })

    // Try to parse the JSON response
    let json = {}
    try {
      const content = response.content
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      json = JSON.parse(jsonMatch ? jsonMatch[0] : content)
    } catch (e) {
      console.error('Failed to parse feedback JSON', e)
      // Fallback
      json = { overallNote: response.content }
    }

    return new Response(JSON.stringify(json), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Feedback AI Error:', error)
    return new Response(JSON.stringify({ error: 'Failed to generate feedback' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
