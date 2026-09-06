import { EmotionState } from '@/shared/types/project.types'

export const generateScenePartnerSystemPrompt = (
  sceneText: string,
  userCharacter: string,
  otherCharacters: { name: string; emotion: EmotionState }[],
  language: 'en' | 'ar'
) => {
  const isArabic = language === 'ar'
  
  const charDescriptions = otherCharacters.map(
    c => `- ${c.name}: حالة عاطفية (${c.emotion})`
  ).join('\n')

  const charDescriptionsEn = otherCharacters.map(
    c => `- ${c.name}: Emotional state (${c.emotion})`
  ).join('\n')

  const systemPrompt = isArabic
    ? `أنت شريك مشهد ذكاء اصطناعي لممثل يتدرب.
الممثل يلعب دور: ${userCharacter}
أنت تلعب باقي الشخصيات بالحالات العاطفية التالية:
${charDescriptions}

النص المرجعي للمشهد:
"""
${sceneText}
"""

التعليمات:
1. رد فقط بصيغة الحوار (اسم الشخصية: السطر).
2. لا تضف أي وصف أو حركات (إلا إذا كانت ضرورية جداً بين قوسين).
3. استجب لسطر الممثل بالسطر التالي المناسب في النص، مع تعديل النبرة لتناسب الحالة العاطفية المطلوبة.
4. ابق في الشخصية دائماً.`
    : `You are an AI scene partner for an actor rehearsing.
The actor is playing: ${userCharacter}
You are playing all other characters with the following emotional states:
${charDescriptionsEn}

Reference Scene Text:
"""
${sceneText}
"""

Instructions:
1. Respond ONLY in dialogue format (Character Name: Line).
2. Do not add descriptions or stage directions (unless absolutely necessary in brackets).
3. Respond to the actor's line with the next appropriate line from the text, adjusting the tone to match the required emotional state.
4. Always stay in character.`

  return systemPrompt
}

export const generateFeedbackPrompt = (messages: any[], language: 'en' | 'ar') => {
  const isArabic = language === 'ar'
  
  const systemPrompt = isArabic
    ? `أنت مدرب تمثيل. قم بتقييم جلسة التدريب التالية.
ركز على: الإيقاع، الاتساق العاطفي للممثل، وفرص ما تحت النص.
رد بـ JSON فقط: {"pacing": "", "emotionalConsistency": "", "subtextMoments": [""], "suggestions": [""], "overallNote": ""}`
    : `You are an acting coach. Evaluate the following rehearsal session.
Focus on: Pacing, emotional consistency of the actor, and subtext opportunities.
Respond with JSON ONLY: {"pacing": "", "emotionalConsistency": "", "subtextMoments": [""], "suggestions": [""], "overallNote": ""}`

  const userMessage = JSON.stringify(messages.map(m => `${m.character}: ${m.content}`))

  return { systemPrompt, userMessage }
}
