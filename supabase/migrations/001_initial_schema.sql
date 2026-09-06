-- Initial Schema for ActorAI Phase 2

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users (extends auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects
CREATE TABLE public.projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  script_title TEXT NOT NULL,
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Script Breakdowns
CREATE TABLE public.script_breakdowns (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  script_text TEXT NOT NULL,
  raw_analysis JSONB NOT NULL,
  characters JSONB DEFAULT '[]'::jsonb,
  scenes JSONB DEFAULT '[]'::jsonb,
  given_circumstances JSONB DEFAULT '{}'::jsonb,
  props JSONB DEFAULT '[]'::jsonb,
  rehearsal_notes JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Character Dossiers
CREATE TABLE public.character_dossiers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  character_name TEXT NOT NULL,
  script_title TEXT NOT NULL,
  life_stages JSONB DEFAULT '{}'::jsonb,
  physical_dimension JSONB DEFAULT '{}'::jsonb,
  social_dimension JSONB DEFAULT '{}'::jsonb,
  psychological_dimension JSONB DEFAULT '{}'::jsonb,
  animal_archetype JSONB DEFAULT NULL,
  user_notes JSONB DEFAULT '{}'::jsonb,
  completed_stages JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Scene Sessions
CREATE TABLE public.scene_sessions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  scene_text TEXT NOT NULL,
  user_character TEXT NOT NULL,
  other_characters JSONB DEFAULT '[]'::jsonb,
  messages JSONB DEFAULT '[]'::jsonb,
  feedback JSONB DEFAULT NULL,
  duration INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.script_breakdowns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.character_dossiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scene_sessions ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see and edit their own data
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can manage own projects" ON public.projects FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage breakdowns for own projects" ON public.script_breakdowns FOR ALL 
USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = script_breakdowns.project_id AND projects.user_id = auth.uid()));

CREATE POLICY "Users can manage characters for own projects" ON public.character_dossiers FOR ALL 
USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = character_dossiers.project_id AND projects.user_id = auth.uid()));

CREATE POLICY "Users can manage sessions for own projects" ON public.scene_sessions FOR ALL 
USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = scene_sessions.project_id AND projects.user_id = auth.uid()));

-- Functions
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_characters_updated_at BEFORE UPDATE ON public.character_dossiers FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
