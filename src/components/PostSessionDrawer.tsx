import { useEffect, useState } from "react";
import { X, Play, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { DrawerContent } from "../types";

interface PostSessionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  content: DrawerContent;
  verseReference: string;
  videoUrl?: string;
}

export function PostSessionDrawer({
  isOpen,
  onClose,
  content,
  verseReference,
  videoUrl,
}: PostSessionDrawerProps) {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!isOpen) setCheckedItems({});
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-stone-50 rounded-t-2xl"
            style={{ maxHeight: "85vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-stone-300 rounded-full" />
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-3 right-4 p-2 text-stone-400 hover:text-stone-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable Content */}
            <div
              className="overflow-y-auto overscroll-contain"
              style={{ maxHeight: "calc(85vh - 44px)" }}
            >
              {/* Header */}
              <div className="px-6 pt-4 pb-6">
                <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">
                  {verseReference}
                </p>
                <h2 className="text-2xl font-semibold text-stone-900">
                  Today's Breakdown
                </h2>
              </div>

              {/* Watch Section */}
              {videoUrl && (
                <div className="px-6 pb-8">
                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-stone-900 rounded-xl hover:bg-stone-800 transition-colors group"
                  >
                    <div className="w-24 h-16 bg-stone-800 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-stone-700 transition-colors">
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 text-stone-900 fill-stone-900 ml-0.5" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm">Watch the teaching</p>
                      <p className="text-stone-400 text-xs mt-0.5">John Piper - Look at the Book</p>
                    </div>
                  </a>
                </div>
              )}

              {/* Notes Section */}
              <div className="px-6 pb-8">
                <h3 className="text-xs uppercase tracking-widest text-stone-400 mb-4">
                  Notes
                </h3>
                <div className="space-y-4 text-stone-700 leading-relaxed">
                  {content.notes.split("\n\n").map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Action Section */}
              <div className="px-6 pb-8">
                <h3 className="text-xs uppercase tracking-widest text-stone-400 mb-4">
                  Today's Action
                </h3>
                <div className="bg-amber-50 rounded-xl p-5 border border-amber-200">
                  <p className="text-stone-800 leading-relaxed">
                    {content.action}
                  </p>
                </div>
              </div>

              {/* Reflect Section */}
              <div className="px-6 pb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs uppercase tracking-widest text-stone-400">
                    Reflect
                  </h3>
                  <span className="text-xs text-stone-400">
                    {completedCount}/{content.reflections.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {content.reflections.map((question, index) => {
                    const isChecked = checkedItems[index];
                    return (
                      <button
                        key={index}
                        onClick={() => toggleCheck(index)}
                        className={`w-full text-left p-4 rounded-xl transition-all ${
                          isChecked
                            ? "bg-stone-200"
                            : "bg-white border border-stone-200 shadow-sm"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                              isChecked
                                ? "bg-stone-900"
                                : "border-2 border-stone-300"
                            }`}
                          >
                            {isChecked && (
                              <Check className="w-3 h-3 text-white" strokeWidth={3} />
                            )}
                          </div>
                          <span
                            className={`flex-1 leading-relaxed ${
                              isChecked
                                ? "text-stone-400 line-through"
                                : "text-stone-700"
                            }`}
                          >
                            {question}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Links Section */}
              <div className="px-6 pb-10">
                <h3 className="text-xs uppercase tracking-widest text-stone-400 mb-4">
                  Connect
                </h3>
                <div className="space-y-3">
                  <a
                    href="https://ig.me/j/AbaElz9nevqsNUtU/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col p-4 bg-white rounded-xl border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all group"
                  >
                    <span className="text-sm font-medium text-stone-900 mb-1">
                      Join our Instagram group
                    </span>
                    <span className="text-xs text-stone-500">
                      Connect with the community on Instagram for support and accountability
                    </span>
                  </a>
                  <a
                    href="https://biblicalbattleplans.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col p-4 bg-white rounded-xl border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all group"
                  >
                    <span className="text-sm font-medium text-stone-900 mb-1">
                      Go deeper
                    </span>
                    <span className="text-xs text-stone-500">
                      Access Biblical Battle Plans for more in-depth study and resources
                    </span>
                  </a>
                  <a
                    href="mailto:dusty@email.com"
                    className="flex flex-col p-4 bg-white rounded-xl border border-stone-200 hover:border-stone-400 hover:shadow-md transition-all group"
                  >
                    <span className="text-sm font-medium text-stone-900 mb-1">
                      Questions?
                    </span>
                    <span className="text-xs text-stone-500">
                      Reach out via email for support or feedback
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
