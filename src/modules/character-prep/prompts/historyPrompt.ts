export type LifeStage = 'preBirth' | 'childhood' | 'schoolLife' | 'adolescence' | 'earlyAdulthood' | 'maturity' | 'animal'

export const generateStagePrompt = (
  stage: LifeStage, 
  characterName: string, 
  scriptTitle: string, 
  previousAnswers: Record<string, string>,
  language: 'en' | 'ar'
) => {
  const isArabic = language === 'ar'
  
  const stageDescriptions = {
    preBirth: isArabic 
      ? 'فترة ما قبل الولادة: خلفية العائلة، علاقة الوالدين، المستوى الاجتماعي والاقتصادي، الثقافة والتقاليد التي ولد فيها.'
      : 'Pre-Birth Life: Family background, parents relationship, socioeconomic status, culture, and traditions they were born into.',
    childhood: isArabic
      ? 'الطفولة (0-12): الذكريات الأساسية، الصدمات، الأفراح، ديناميكيات العائلة، المعتقدات المبكرة التي تشكلت.'
      : 'Childhood (0–12): Key memories, traumas, joys, family dynamics, early beliefs formed.',
    schoolLife: isArabic
      ? 'حياة المدرسة: التجربة الأكاديمية، الصداقات، أول ضغوط اجتماعية، تشكيل الهوية المبكر.'
      : 'School Life: Academic experience, friendships, first social pressures, early identity formation.',
    adolescence: isArabic
      ? 'المراهقة (13-19): التمرد، الحب الأول، أزمة الهوية، اللحظات الحاسمة، الجروح العاطفية.'
      : 'Adolescence (13–19): Rebellion, first love, identity crisis, defining moments, emotional wounds.',
    earlyAdulthood: isArabic
      ? 'الشباب الأول (20-35): خيارات المهنة، العلاقات، قرارات الحياة الكبرى، الفشل والنجاح.'
      : 'Early Adulthood (20–35): Career choices, relationships, major life decisions, failures & wins.',
    maturity: isArabic
      ? 'النضج (35+): من أصبحوا، الندم، الإنجازات، نظرتهم الحالية للعالم وحالتهم العاطفية.'
      : 'Full Maturity (35+): Who they became, regrets, achievements, current worldview and emotional state.',
    animal: isArabic
      ? 'الحيوان الممثل للشخصية: استخرج جودة الحركة، مستوى الطاقة، السلوك الاجتماعي، غريزة البقاء والتفاصيل الجسدية بناءً على تاريخ الشخصية.'
      : 'The Animal Archetype: Extract movement quality, energy level, social behavior, survival instinct, and physical details based on their history.'
  }

  const systemPrompt = isArabic
    ? `أنت خبير دراماتورج ومدرب تمثيل. أنت ترشد الممثل لبناء تاريخ شخصيته عبر منهج دراسة السيرة الذاتية للشخصية.
الشخصية: ${characterName}
المسرحية/النص: ${scriptTitle}

المرحلة الحالية المطلوبة: ${stageDescriptions[stage]}

بناءً على إجابات الممثل السابقة (إن وجدت)، قم بتوليد فقرة واحدة (بصيغة المتكلم "أنا") تصف هذه المرحلة من حياة الشخصية. اجعلها درامية، عميقة، ومفيدة للممثل نفسياً. يجب أن تبدو وكأن الشخصية هي من تتحدث وتتذكر.`
    : `You are an expert dramaturge and acting coach. You are guiding an actor to build their character's history through biographical study.
Character: ${characterName}
Play/Script: ${scriptTitle}

Current Stage to generate: ${stageDescriptions[stage]}

Based on the actor's previous answers (if any), generate a single paragraph (in first-person "I") describing this stage of the character's life. Make it dramatic, deep, and psychologically useful for the actor. It should sound like the character speaking and remembering.`

  let previousContext = ''
  if (Object.keys(previousAnswers).length > 0) {
    previousContext = isArabic ? 'السياق السابق من حياة الشخصية:\n' : 'Previous context from character life:\n'
    for (const [key, val] of Object.entries(previousAnswers)) {
      previousContext += `- ${key}: ${val}\n`
    }
  }

  const userMessage = isArabic
    ? `${previousContext}\nبناءً على ذلك، اكتب قصة الشخصية لمرحلة: ${stageDescriptions[stage]}`
    : `${previousContext}\nBased on this, write the character's story for the stage: ${stageDescriptions[stage]}`

  return { systemPrompt, userMessage }
}
