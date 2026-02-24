import { useState, useEffect } from "react";
import { PostSessionDrawer } from "./components/PostSessionDrawer";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTimeState } from "./hooks/useTimeState";
import { useVerse } from "./hooks/useVerse";
import { timeStates } from "./data/sessionContent";
import { getVerseContent, getVideoUrl } from "./data/getVerseContent";
import type { TimeState } from "./types";

// Animation variants
const slideInFromLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 0.9, x: 0 },
  transition: { duration: 0.6, delay: 0.2 },
};

const slideInFromRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 0.9, x: 0 },
  transition: { duration: 0.6, delay: 0.2 },
};

const slideUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay },
});

// Helper to get verse styling based on time state
const getVerseClassName = (timeState: TimeState) => {
  const base = "leading-[0.95] mb-6 md:mb-8 transition-all duration-1000";
  if (timeState === "night") return `${base} neon-text`;
  return `${base} text-stroke`;
};

// Background Layer Component with rotating images
function BackgroundLayer({ timeState, config }: { timeState: TimeState; config: typeof timeStates[TimeState] }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = config.backgroundImages;

  useEffect(() => {
    // Rotate through images every 8 seconds
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Reset to first image (BMX) when time state changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [timeState]);

  return (
    <>
      {/* Render all images with opacity transitions for smooth crossfade */}
      {images.map((image, index) => (
        <motion.div
          key={`${timeState}-${index}`}
          initial={{ opacity: index === 0 ? 1 : 0 }}
          animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="fixed inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}
      <motion.div
        key={`overlay-${timeState}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="fixed inset-0"
        style={{ backgroundColor: config.overlay }}
      />
      <div className="noise-texture fixed inset-0" />
      <div className="film-grain fixed inset-0" />
      
      {/* Sport indicator dots */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className="group relative"
            aria-label={`View ${['BMX', 'Skateboarding', 'Mountain Bike', 'Dirt Bike'][index]} background`}
          >
            <div
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            />
            {/* Tooltip on hover */}
            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {['BMX', 'Skate', 'MTB', 'Dirt Bike'][index]}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

// Top Navigation Component
function TopNav({ formattedTime, colors }: { formattedTime: string; colors: typeof timeStates[TimeState]["colors"] }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 md:px-8 py-4 md:py-6 transition-colors duration-1000 backdrop-blur-sm bg-black/10">
      <motion.div
        {...slideInFromLeft}
        className="flex items-center gap-3"
      >
        <a 
          href="https://www.sendittogether.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105 active:scale-95"
        >
          <img 
            src="/small_logo.jpeg" 
            alt="Send It Together" 
            className="h-12 md:h-14 w-auto rounded-lg shadow-xl ring-2 ring-white/20"
          />
        </a>
        <span
          className="uppercase tracking-widest font-mono hidden sm:inline"
          style={{ color: colors.text, fontSize: "0.75rem" }}
        >
          [ COLOSSIANS ]
        </span>
      </motion.div>
      <motion.div
        {...slideInFromRight}
        className="font-mono tracking-tight tabular-nums"
        style={{ color: colors.text, fontSize: "1.25rem" }}
      >
        {formattedTime}
      </motion.div>
    </nav>
  );
}

// Verse Display Component
function VerseDisplay({
  verse,
  dayNumber,
  totalVerses,
  isToday,
  timeState,
  colors,
  onPrevious,
  onNext,
  onToday,
}: {
  verse: { text: string; reference: string };
  dayNumber: number;
  totalVerses: number;
  isToday: boolean;
  timeState: TimeState;
  colors: typeof timeStates[TimeState]["colors"];
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
}) {
  return (
    <div className="max-w-5xl w-full text-center">
      {/* State Label */}
      <motion.div
        key={`label-${timeState}`}
        {...slideUp(0.3)}
        className="font-mono uppercase tracking-[0.3em] mb-4 md:mb-6"
        style={{ color: colors.text, fontSize: "clamp(0.75rem, 2vw, 1rem)" }}
      >
        {timeStates[timeState].name}
      </motion.div>

      {/* Verse Text */}
      <motion.h1
        key={`verse-${verse.text}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className={getVerseClassName(timeState)}
        style={{
          color: colors.text,
          fontSize: "clamp(1.5rem, 5vw, 4rem)",
          fontFamily: "'Bebas Neue', 'Impact', sans-serif",
          letterSpacing: "-0.03em",
        }}
      >
        {verse.text}
      </motion.h1>

      {/* Reference with Navigation + Day Info */}
      <motion.div
        key={`ref-${verse.reference}`}
        {...slideUp(0.6)}
        className="flex items-center justify-center gap-4"
      >
        <button
          onClick={onPrevious}
          className="p-3 opacity-70 hover:opacity-100 transition-all rounded-full backdrop-blur-sm hover:scale-110"
          style={{
            color: colors.text,
            backgroundColor: "rgba(0, 0, 0, 0.3)"
          }}
          aria-label="Previous day"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div
          className="font-mono uppercase px-6 py-3 rounded-lg backdrop-blur-sm flex flex-col items-center gap-1"
          style={{
            color: colors.text,
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            textShadow: "2px 2px 8px rgba(0, 0, 0, 0.8)"
          }}
        >
          <span className="tracking-[0.5em]" style={{ fontSize: "clamp(1rem, 3vw, 1.5rem)" }}>
            {verse.reference}
          </span>
          {isToday ? (
            <span className="tracking-widest" style={{ fontSize: "0.6rem", opacity: 0.7 }}>
              DAY {dayNumber} OF {totalVerses}
            </span>
          ) : (
            <button
              onClick={onToday}
              className="tracking-widest hover:opacity-100 transition-opacity underline underline-offset-2"
              style={{ fontSize: "0.6rem", opacity: 0.7 }}
            >
              &#8617; BACK TO TODAY
            </button>
          )}
        </div>
        <button
          onClick={onNext}
          className="p-3 opacity-70 hover:opacity-100 transition-all rounded-full backdrop-blur-sm hover:scale-110"
          style={{
            color: colors.text,
            backgroundColor: "rgba(0, 0, 0, 0.3)"
          }}
          aria-label="Next day"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </motion.div>
    </div>
  );
}

// Warm Up Button Component (top of page, mirrors Post Session style)
function WarmUpButton({
  isVisible,
  colors,
}: {
  isVisible: boolean;
  colors: typeof timeStates[TimeState]["colors"];
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-30 flex flex-col items-center pointer-events-none" style={{ paddingTop: "5rem" }}>
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex flex-col items-center pointer-events-auto"
      >
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="group relative overflow-hidden"
          style={{ backgroundColor: colors.text, color: colors.bg }}
        >
          <div className="px-6 py-3 font-mono uppercase tracking-[0.2em] flex items-center gap-3 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <span style={{ fontSize: "0.8rem" }}>WARM UP</span>
            <span className="text-base">{isOpen ? "\u00d7" : "+"}</span>
          </div>
          <div className="noise-texture absolute inset-0 opacity-20" />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden w-screen flex justify-center"
            >
              <p
                className="font-mono max-w-md text-center px-6 py-4 mt-2 rounded-lg mx-4 shadow-lg"
                style={{
                  color: "#1a1a1a",
                  fontSize: "0.7rem",
                  lineHeight: 1.7,
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                }}
              >
                Take a moment to pray for the Lord to meet us in His word, helping us to see more clearly who He is, who we are, what Christ has done for us, and how it will give us wisdom and direction in our daily lives.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// Post Session Button Component
function PostSessionButton({
  isVisible,
  colors,
  onClick,
}: {
  isVisible: boolean;
  colors: typeof timeStates[TimeState]["colors"];
  onClick: () => void;
}) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-6"
    >
      <button
        onClick={onClick}
        className="group relative overflow-hidden"
        style={{ backgroundColor: colors.text, color: colors.bg }}
      >
        <div className="px-8 py-4 font-mono uppercase tracking-[0.2em] flex items-center gap-3 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
          <span style={{ fontSize: "0.875rem" }}>POST SESSION</span>
          <span className="text-lg transition-transform duration-300 group-hover:rotate-90">
            [ + ]
          </span>
        </div>
        <div className="noise-texture absolute inset-0 opacity-20" />
      </button>
    </motion.div>
  );
}

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { timeState, formattedTime } = useTimeState();
  const { verse, dayNumber, totalVerses, isToday, goToNextDay, goToPreviousDay, goToToday } = useVerse();

  const config = timeStates[timeState];
  const content = getVerseContent(verse.reference, timeState);
  const videoUrl = getVideoUrl(verse.reference);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <BackgroundLayer timeState={timeState} config={config} />
      <TopNav formattedTime={formattedTime} colors={config.colors} />
      <WarmUpButton isVisible={!isDrawerOpen} colors={config.colors} />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 md:px-8 pb-32 pt-20">
        <VerseDisplay
          verse={verse}
          dayNumber={dayNumber}
          totalVerses={totalVerses}
          isToday={isToday}
          timeState={timeState}
          colors={config.colors}
          onPrevious={goToPreviousDay}
          onNext={goToNextDay}
          onToday={goToToday}
        />
      </main>

      <PostSessionButton
        isVisible={!isDrawerOpen}
        colors={config.colors}
        onClick={() => setIsDrawerOpen(true)}
      />

      <PostSessionDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        content={content}
        verseReference={verse.reference}
        videoUrl={videoUrl}
      />
    </div>
  );
}
