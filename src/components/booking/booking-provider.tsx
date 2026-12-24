"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarCheck, CalendarClock, Clock } from "lucide-react";
import { AppointmentBooking } from "@/sections/booking/appointment-booking";

interface BookingContextValue {
  isOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue | null {
  return useContext(BookingContext);
}

interface TransitionState {
  title: string;
  subtitle: string;
  isBooking: boolean;
}

const PREVIEW_SLOTS = ["10:00", "14:30", "18:00"] as const;

export function BookingProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<"portfolio" | "booking">("portfolio");
  const [transition, setTransition] = useState<TransitionState | null>(null);
  const timersRef = useRef<number[]>([]);
  const reduceMotion = useReducedMotion();

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const runTransition = useCallback(
    (target: "portfolio" | "booking", state: TransitionState) => {
      clearTimers();

      if (reduceMotion) {
        setView(target);
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      setTransition(state);

      const swapTimer = window.setTimeout(() => {
        setView(target);
        window.scrollTo({ top: 0, behavior: "auto" });
      }, 520);

      const finishTimer = window.setTimeout(() => {
        setTransition(null);
      }, 1050);

      timersRef.current.push(swapTimer, finishTimer);
    },
    [clearTimers, reduceMotion]
  );

  const openBooking = useCallback(() => {
    runTransition("booking", {
      title: "Opening Scheduler",
      subtitle: "Loading available dates & 30-min time slots...",
      isBooking: true,
    });
  }, [runTransition]);

  const closeBooking = useCallback(() => {
    runTransition("portfolio", {
      title: "Returning to Portfolio",
      subtitle: "Taking you back to Aryan Arihant's work...",
      isBooking: false,
    });
  }, [runTransition]);

  return (
    <BookingContext.Provider
      value={{
        isOpen: view === "booking",
        openBooking,
        closeBooking,
      }}
    >
      {view === "booking" ? (
        <AppointmentBooking onBack={closeBooking} />
      ) : (
        children
      )}

      <AnimatePresence>
        {transition && (
          <motion.div
            key="appointment-curtain"
            role="status"
            aria-live="polite"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#171719] px-6 text-white"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.28)_1px,transparent_1px)] [background-size:22px_22px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
              className="relative w-full max-w-sm space-y-6 text-center"
            >
              {/* Animated Mini Calendar Card */}
              <div className="mx-auto w-64 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.05] p-5 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
                    <CalendarClock className="size-3.5" aria-hidden="true" />
                    <span>1-on-1 Call</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white">
                    <span className="size-1.5 rounded-full bg-success animate-pulse" />
                    30 min
                  </span>
                </div>

                <div className="my-4 flex justify-center">
                  <motion.div
                    initial={{ rotateY: -90, scale: 0.8 }}
                    animate={{ rotateY: 0, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 18,
                      delay: 0.14,
                    }}
                    className="grid size-16 place-items-center rounded-2xl bg-white text-[#171719] shadow-lg"
                  >
                    <CalendarCheck className="size-8" aria-hidden="true" />
                  </motion.div>
                </div>

                {transition.isBooking && (
                  <div className="grid grid-cols-3 gap-1.5 pt-1">
                    {PREVIEW_SLOTS.map((slot, idx) => (
                      <motion.span
                        key={slot}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: 0.22 + idx * 0.09,
                        }}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold ${
                          idx === 2
                            ? "bg-white text-[#171719]"
                            : "border border-white/15 bg-white/5 text-white/75"
                        }`}
                      >
                        <Clock className="size-2.5" aria-hidden="true" />
                        {slot}
                      </motion.span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <p className="text-xl font-semibold tracking-tight text-white">
                  {transition.title}
                </p>
                <p className="text-xs text-white/65">{transition.subtitle}</p>
              </div>

              <div className="mx-auto h-1 w-44 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full rounded-full bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
