import Groq from 'groq-sdk'
import type { AIProvider, AIMessage, AIOptions, AIResponse } from './AIProvider.interface'

const GROQ_MODEL = 'llama-3.3-70b-versatile'
const GROQ_MODEL_FAST = 'llama-3.1-8b-instant'

export class GroqProvider implements AIProvider {
  private readonly client: Groq

  constructor() {
    this.client = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    })
  }

  async complete(messages: AIMessage[], options: AIOptions = {}): Promise<AIResponse> {
    const completion = await this.client.chat.completions.create({
      model: options.model ?? GROQ_MODEL,
      messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 4096,
      stream: false,
    })

    return {
      content: completion.choices[0]?.message?.content ?? '',
      tokensUsed: completion.usage?.total_tokens,
    }
  }

  stream(messages: AIMessage[], options: AIOptions = {}): ReadableStream<string> {
    const client = this.client
    const model = options.model ?? GROQ_MODEL

    return new ReadableStream<string>({
      async start(controller) {
        try {
          const stream = await client.chat.completions.create({
            model,
            messages,
            temperature: options.temperature ?? 0.7,
            max_tokens: options.maxTokens ?? 4096,
            stream: true,
          })

          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content ?? ''
            if (text) {
              controller.enqueue(text)
            }
          }

          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })
  }
}

// Singleton instance — server-side only
let groqInstance: GroqProvider | null = null

export const getGroqProvider = (): GroqProvider => {
  if (!groqInstance) {
    groqInstance = new GroqProvider()
  }
  return groqInstance
}
