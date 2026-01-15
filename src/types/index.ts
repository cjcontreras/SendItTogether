export type TimeState = "morning" | "afternoon" | "night";

export interface TimeStateConfig {
  name: string;
  timeRange: string;
  colors: {
    bg: string;
    text: string;
    accent: string;
  };
  backgroundImages: string[];
  overlay: string;
}

// Legacy format (time-based)
export interface SessionContent {
  videoId: string;
  coachNotes: string;
  trickTip: string;
  mentalReps: string[];
}

// New format (verse-specific)
export interface VerseContent {
  reference: string;
  notes: string;
  action: string;
  reflections: string[];
  videoUrl?: string;
}

// Content passed to drawer (unified format)
export interface DrawerContent {
  notes: string;
  action: string;
  reflections: string[];
}
