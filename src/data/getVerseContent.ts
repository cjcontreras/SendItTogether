import type { DrawerContent, TimeState } from "../types";
import { sessionContent } from "./sessionContent";
import verseContentData from "./verseContent.json";

/**
 * Get content for a specific verse reference
 * Falls back to time-based content if verse-specific content doesn't exist
 */
export function getVerseContent(
  reference: string,
  timeState: TimeState
): DrawerContent {
  // Check if we have verse-specific content
  const verseContent = (verseContentData as any)[reference];
  
  if (verseContent && verseContent.notes) {
    return {
      notes: verseContent.notes,
      action: verseContent.action,
      reflections: verseContent.reflections,
    };
  }

  // Fallback to time-based content
  const fallback = sessionContent[timeState];
  return {
    notes: fallback.coachNotes,
    action: fallback.trickTip,
    reflections: fallback.mentalReps,
  };
}

/**
 * Get video URL for a specific verse reference
 */
export function getVideoUrl(reference: string): string | undefined {
  const verseContent = (verseContentData as any)[reference];
  return verseContent?.videoUrl;
}

/**
 * Check if verse-specific content exists
 */
export function hasVerseContent(reference: string): boolean {
  return !!((verseContentData as any)[reference]?.notes);
}

/**
 * Get count of generated verse content
 */
export function getGeneratedCount(): number {
  return Object.keys(verseContentData).filter(
    key => key !== "_placeholder"
  ).length;
}
