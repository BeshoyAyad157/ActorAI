// AI Provider interface — Dependency Inversion Principle
// High-level modules depend on this abstraction, not on Groq/OpenAI directly

export interface AIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface AIOptions {
  model?: string
  temperature?: number
  maxTokens?: number
  language?: 'en' | 'ar'
}

export interface AIResponse {
  content: string
  tokensUsed?: number
}

export interface AIProvider {
  complete(messages: AIMessage[], options?: AIOptions): Promise<AIResponse>
  stream(messages: AIMessage[], options?: AIOptions): ReadableStream<string>
}
