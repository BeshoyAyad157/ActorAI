'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Project, ScriptBreakdown, CharacterDossier, SceneSession } from '@/shared/types/project.types'

interface ProjectStore {
  projects: Project[]
  activeProjectId: string | null
  
  // Project CRUD
  createProject: (name: string, scriptTitle: string) => Project
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  setActiveProject: (id: string | null) => void
  getProject: (id: string) => Project | undefined
  
  // Script breakdowns
  saveBreakdown: (projectId: string, breakdown: ScriptBreakdown) => void
  
  // Character dossiers
  saveCharacter: (projectId: string, character: CharacterDossier) => void
  updateCharacter: (projectId: string, characterId: string, updates: Partial<CharacterDossier>) => void
  
  // Scene sessions
  saveSession: (projectId: string, session: SceneSession) => void
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      projects: [],
      activeProjectId: null,
      
      createProject: (name, scriptTitle) => {
        const project: Project = {
          id: generateId(),
          name,
          scriptTitle,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          breakdowns: [],
          characters: [],
          sessions: [],
          notes: [],
          progress: 0,
        }
        set((state) => ({ projects: [project, ...state.projects] }))
        return project
      },
      
      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }))
      },
      
      deleteProject: (id) => {
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          activeProjectId: state.activeProjectId === id ? null : state.activeProjectId,
        }))
      },
      
      setActiveProject: (id) => set({ activeProjectId: id }),
      
      getProject: (id) => get().projects.find((p) => p.id === id),
      
      saveBreakdown: (projectId, breakdown) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  breakdowns: [breakdown, ...p.breakdowns.filter((b) => b.id !== breakdown.id)],
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },
      
      saveCharacter: (projectId, character) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  characters: [character, ...p.characters.filter((c) => c.id !== character.id)],
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },
      
      updateCharacter: (projectId, characterId, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  characters: p.characters.map((c) =>
                    c.id === characterId ? { ...c, ...updates } : c
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },
      
      saveSession: (projectId, session) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  sessions: [session, ...p.sessions],
                  updatedAt: new Date().toISOString(),
                }
              : p
          ),
        }))
      },
    }),
    {
      name: 'actor-ai-projects',
    }
  )
)
