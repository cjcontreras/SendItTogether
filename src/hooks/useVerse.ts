import { useState, useMemo, useCallback } from "react";
import { getVerseByIndex, TOTAL_VERSES } from "../data/verses";

interface UseVerseReturn {
  verse: {
    reference: string;
    text: string;
    chapter: number;
    verseNumber: number;
  };
  dayNumber: number;
  totalVerses: number;
  isToday: boolean;
  goToNextDay: () => void;
  goToPreviousDay: () => void;
  goToToday: () => void;
}

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

export function useVerse(): UseVerseReturn {
  const todayDayOfYear = getDayOfYear();
  const [dayOffset, setDayOffset] = useState(0);

  // Current viewing day (with offset applied)
  const currentDay = todayDayOfYear + dayOffset;

  const verse = useMemo(() => {
    // Day 1 = verse index 0 (Col 1:1), Day 12 = verse index 11 (Col 1:12)
    const verseIndex = (currentDay - 1) % TOTAL_VERSES;
    // Handle negative modulo for past days before day 1
    const safeIndex = verseIndex < 0 ? TOTAL_VERSES + verseIndex : verseIndex;
    const verseData = getVerseByIndex(safeIndex);
    return {
      reference: verseData.reference,
      text: verseData.text,
      chapter: verseData.chapter,
      verseNumber: verseData.verse,
    };
  }, [currentDay]);

  const goToNextDay = useCallback(() => {
    setDayOffset((prev) => prev + 1);
  }, []);

  const goToPreviousDay = useCallback(() => {
    setDayOffset((prev) => prev - 1);
  }, []);

  const goToToday = useCallback(() => {
    setDayOffset(0);
  }, []);

  // Calculate which day number in the 95-day cycle
  const cycleDay = ((currentDay - 1) % TOTAL_VERSES) + 1;
  const safeCycleDay = cycleDay <= 0 ? TOTAL_VERSES + cycleDay : cycleDay;

  return {
    verse,
    dayNumber: safeCycleDay,
    totalVerses: TOTAL_VERSES,
    isToday: dayOffset === 0,
    goToNextDay,
    goToPreviousDay,
    goToToday,
  };
}
