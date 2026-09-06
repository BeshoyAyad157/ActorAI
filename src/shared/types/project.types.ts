// Shared project types — designed to mirror future Supabase schema

export interface Project {
  id: string
  name: string
  scriptTitle: string
  createdAt: string
  updatedAt: string
  breakdowns: ScriptBreakdown[]
  characters: CharacterDossier[]
  sessions: SceneSession[]
  notes: ProjectNote[]
  progress: number // 0-100
}

export interface ScriptBreakdown {
  id: string
  projectId: string
  scriptText: string
  createdAt: string
  characters: ExtractedCharacter[]
  scenes: SceneBreakdown[]
  givenCircumstances: GivenCircumstances
  props: string[]
  rehearsalNotes: string[]
  rawAnalysis: string
}

export interface ExtractedCharacter {
  name: string
  role: 'protagonist' | 'antagonist' | 'supporting' | 'minor'
  description: string
  relationships: CharacterRelationship[]
  objective: string
}

export interface CharacterRelationship {
  characterName: string
  relationshipType: string
  dynamicDescription: string
}

export interface SceneBreakdown {
  number: number
  title: string
  objective: string
  conflict: string
  emotionalBeat: string
  subtext: string
  characters: string[]
  stageDirections: string
}

export interface GivenCircumstances {
  who: string
  what: string
  where: string
  when: string
  why: string
}

// Character Dossier types
export interface CharacterDossier {
  id: string
  projectId: string
  characterName: string
  scriptTitle: string
  createdAt: string
  updatedAt: string
  
  // Life stages
  lifeStages: LifeStageData
  
  // Three dimensions
  physicalDimension: PhysicalDimension
  socialDimension: SocialDimension
  psychologicalDimension: PsychologicalDimension
  
  // Animal archetype
  animalArchetype: AnimalArchetype | null
  
  // User notes per section
  userNotes: Record<string, string>
  
  // Completion status
  completedStages: string[]
}

export interface LifeStageData {
  preBirth: string
  childhood: string
  schoolLife: string
  adolescence: string
  earlyAdulthood: string
  maturity: string
}

export interface PhysicalDimension {
  clothing: string
  walk: string
  speech: string
  gestures: string
  spaceOccupation: string
  tensionAreas: string
}

export interface SocialDimension {
  relationships: string
  behaviorVariations: string
  powerDynamics: string
  socialMasks: string
  socialEntryExit: string
}

export interface PsychologicalDimension {
  coreWound: string
  deepestFear: string
  deepestDesire: string
  defenseMechanisms: string
  selfDeception: string
  identityGap: string
  personalityType: string
}

export interface AnimalArchetype {
  animal: string
  movementQuality: string
  energyLevel: string
  socialBehavior: string
  survivalInstinct: string
  physicalDetails: string
}

// Scene Partner types
export interface SceneSession {
  id: string
  projectId: string
  sceneText: string
  userCharacter: string
  otherCharacters: CharacterRole[]
  messages: RehearsalMessage[]
  feedback: SessionFeedback | null
  createdAt: string
  duration: number // seconds
}

export interface CharacterRole {
  name: string
  emotion: EmotionState
}

export type EmotionState =
  | 'angry' | 'sad' | 'sarcastic' | 'nervous' | 'cold'
  | 'loving' | 'desperate' | 'manipulative' | 'joyful' | 'broken'

export interface RehearsalMessage {
  id: string
  role: 'user' | 'assistant'
  character: string
  content: string
  timestamp: string
}

export interface SessionFeedback {
  pacing: string
  emotionalConsistency: string
  subtextMoments: string[]
  suggestions: string[]
  overallNote: string
}

// Project notes
export interface ProjectNote {
  id: string
  characterId?: string
  content: string
  createdAt: string
  updatedAt: string
}
