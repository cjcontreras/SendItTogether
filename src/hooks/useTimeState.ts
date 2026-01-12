import { useState, useEffect } from "react";
import type { TimeState } from "../types";

function getTimeState(hour: number): TimeState {
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "night";
}

interface UseTimeStateReturn {
  timeState: TimeState;
  currentTime: Date;
  formattedTime: string;
}

export function useTimeState(): UseTimeStateReturn {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hour = currentTime.getHours();
  const timeState = getTimeState(hour);

  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return {
    timeState,
    currentTime,
    formattedTime,
  };
}
