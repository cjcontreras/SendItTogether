import type { SessionContent, TimeState } from "../types";

export const sessionContent: Record<TimeState, SessionContent> = {
  morning: {
    videoId: "dQw4w9WgXcQ", // Replace with actual Colossians teaching video
    coachNotes: `Today's warm-up is about setting your mental posture. Before you hit the streets or the park, you're checking your board, your stance, your focus.

Paul is telling us to do the same thing spiritually. Set your mind. Lock in. Don't let the noise of the world dictate your session.

This isn't passive meditation—it's an active choice to orient yourself toward what matters: eternal things, kingdom things, the stuff that won't fade when the sun sets.`,
    trickTip:
      "Before you check your phone this morning, say this verse out loud. Three times. Let it set your stance for the day.",
    mentalReps: [
      "What is distracting you from your line today?",
      "Where is your mind defaulting to right now—worry, comparison, or peace?",
      "How can you 'set your mind above' before your feet hit the ground?",
    ],
  },
  afternoon: {
    videoId: "dQw4w9WgXcQ", // Replace with actual Colossians teaching video
    coachNotes: `The session is live. The heat is on. You're sweating, grinding, committing to the trick.

Colossians 3:23 is Paul's way of saying: Whatever you're doing right now—your job, your art, your relationships, your literal skateboarding—do it like it's your magnum opus. Don't phone it in. Don't half-send it.

"Work at it with all your heart" doesn't mean burn out. It means bring full presence. Full intention. Full heart.

God sees your effort. Even when no one else is watching. Even when the clip doesn't land.`,
    trickTip:
      "Pick ONE thing you're doing today that feels mundane or frustrating. Approach it like it's the final line in your video part. Give it everything.",
    mentalReps: [
      "What are you holding back on that needs full commitment?",
      "Are you working for approval or working from purpose?",
      "What would change if you treated this afternoon like it mattered eternally?",
    ],
  },
  night: {
    videoId: "dQw4w9WgXcQ", // Replace with actual Colossians teaching video
    coachNotes: `The streets are quiet. The footage is loading. You're reviewing the day, seeing what landed, what didn't, what needs another run.

Paul is saying: "I'm toiling. I'm struggling. But I'm doing it with HIS energy, not mine."

This is the secret to sustainability. You can't run on fumes forever. You can't edit your life into perfection. But you CAN tap into a source that doesn't run dry.

The night isn't just for rest—it's for reflection. For acknowledging the grind. For remembering whose strength you're actually running on.`,
    trickTip:
      'Write down one thing that exhausted you today. Then ask: "God, how do I do this tomorrow with YOUR energy, not just mine?"',
    mentalReps: [
      "Where did you feel God's energy today vs. running on fumes?",
      "What's one thing you're still holding onto that you need to release tonight?",
      "How did today's struggles shape you closer to who you're becoming?",
    ],
  },
};

// Import local images
import bmxMorning from "../assets/bmx/morning.jpg";
import bmxDay from "../assets/bmx/day.jpg";
import bmxEvening from "../assets/bmx/evening.jpg";
import motoMorning from "../assets/moto/morning.jpg";
import motoDay from "../assets/moto/day.jpg";
import motoEvening from "../assets/moto/evening.jpg";
import mtbMorning from "../assets/mtb/morning.jpg";
import mtbDay from "../assets/mtb/day.jpg";
import mtbEvening from "../assets/mtb/evening.jpg";

// Action sports background images - BMX first, then others
export const actionSportsImages = {
  morning: [
    // BMX - Morning
    bmxMorning,
    // Skateboarding - Bowl/Morning (placeholder - add to assets/skate/morning.jpg)
    "https://images.unsplash.com/photo-1666602707815-dad6d842f03b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    // Mountain Bike - Morning
    mtbMorning,
    // Motocross - Morning
    motoMorning,
  ],
  afternoon: [
    // BMX - Day
    bmxDay,
    // Skateboarding - Day (placeholder - add to assets/skate/day.jpg)
    "https://images.unsplash.com/photo-1761772595726-ade49369a889?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    // Mountain Bike - Day
    mtbDay,
    // Motocross - Day
    motoDay,
  ],
  night: [
    // BMX - Evening
    bmxEvening,
    // Skateboarding - Evening (placeholder - add to assets/skate/evening.jpg)
    "https://images.unsplash.com/photo-1765979275052-84deea336dd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    // Mountain Bike - Evening
    mtbEvening,
    // Motocross - Evening
    motoEvening,
  ],
};

// Time state configurations
export const timeStates: Record<TimeState, {
  name: string;
  timeRange: string;
  colors: {
    bg: string;
    text: string;
    accent: string;
  };
  backgroundImages: string[];
  overlay: string;
}> = {
  morning: {
    name: "THE WARM UP",
    timeRange: "5:00 AM – 11:59 AM",
    colors: {
      bg: "#E8EDF2",
      text: "#1A1A1A",
      accent: "#9DB4C8",
    },
    backgroundImages: actionSportsImages.morning,
    overlay: "rgba(232, 237, 242, 0.3)",
  },
  afternoon: {
    name: "THE SESSION",
    timeRange: "12:00 PM – 6:00 PM",
    colors: {
      bg: "#1A1A1A",
      text: "#FFFFFF",
      accent: "#FFD700",
    },
    backgroundImages: actionSportsImages.afternoon,
    overlay: "rgba(26, 26, 26, 0.5)",
  },
  night: {
    name: "THE EDIT",
    timeRange: "6:00 PM – 4:59 AM",
    colors: {
      bg: "#0A0A0A",
      text: "#39FF14",
      accent: "#8B5CF6",
    },
    backgroundImages: actionSportsImages.night,
    overlay: "rgba(10, 10, 10, 0.7)",
  },
};
