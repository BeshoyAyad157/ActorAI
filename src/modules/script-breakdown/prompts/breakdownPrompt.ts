export const generateBreakdownPrompt = (scriptText: string, language: 'en' | 'ar') => {
  const isArabic = language === 'ar'
  
  const systemPrompt = isArabic
    ? `أنت خبير دراماتورج ومدرب تمثيل (بمنهج ستانيسلافسكي). مهمتك تحليل النص المسرحي المرفق واستخراج العناصر التالية بشكل دقيق:
1. الشخصيات: قائمة بالشخصيات، أدوارها (بطل، مساعد، الخ)، وصفها، وخريطة علاقاتها.
2. المشاهد: تقسيم النص لمشاهد مع تحديد الهدف (Objective)، الصراع (Conflict)، النبضة العاطفية (Emotional Beat)، وما تحت النص (Subtext).
3. الظروف المعطاة: (من، ماذا، أين، متى، لماذا).
4. الأدوات والديكور (Props & Set).
5. ملاحظات البروفة: نصائح للممثلين مبنية على النص.

يجب أن يكون الرد بصيغة JSON صحيحة تماماً وتتطابق مع الهيكل المطلوب. لا تضف أي نص خارج الـ JSON.`
    : `You are an expert dramaturge and acting coach (Stanislavski method). Your task is to analyze the provided script text and extract the following elements accurately:
1. Characters: List of characters, roles (protagonist, antagonist, etc.), description, and relationships map.
2. Scenes: Divide into scenes, identifying Objective, Conflict, Emotional Beat, and Subtext.
3. Given Circumstances: (Who, What, Where, When, Why).
4. Props & Set Elements.
5. Rehearsal Notes: Actionable advice for actors based on the text.

Respond ONLY with valid JSON matching the exact schema requested. Do not include any markdown formatting or text outside the JSON object.`

  const jsonSchema = `{
    "characters": [
      {
        "name": "string",
        "role": "protagonist | antagonist | supporting | minor",
        "description": "string",
        "objective": "string",
        "relationships": [
          { "characterName": "string", "relationshipType": "string", "dynamicDescription": "string" }
        ]
      }
    ],
    "scenes": [
      {
        "number": 1,
        "title": "string",
        "objective": "string",
        "conflict": "string",
        "emotionalBeat": "string",
        "subtext": "string",
        "characters": ["string"],
        "stageDirections": "string"
      }
    ],
    "givenCircumstances": {
      "who": "string",
      "what": "string",
      "where": "string",
      "when": "string",
      "why": "string"
    },
    "props": ["string"],
    "rehearsalNotes": ["string"]
  }`

  const userMessage = `${isArabic ? 'حلل هذا النص واستخرج العناصر بصيغة JSON:' : 'Analyze this script and extract the elements in JSON format:'}\n\nSchema:\n${jsonSchema}\n\nScript Text:\n"""\n${scriptText.substring(0, 30000)} /* Limiting text length for API */\n"""`

  return { systemPrompt, userMessage }
}
