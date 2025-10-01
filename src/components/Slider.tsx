import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSlider } from "../hooks/useSlider";
import { ChevronLeft, ChevronRight } from "lucide-react";

type SliderProps = {
  items: (string | React.ReactNode)[];
};

export default function Slider({ items = [] }: SliderProps) {
  const { current, next, prev, goTo } = useSlider({ length: items.length });

  return (
    <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-2xl bg-white dark:bg-gray-900 shadow-md">
      <div className="relative h-64 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex items-center justify-center p-6 text-center"
          >
            {typeof items[current] === "string" ? (
              <p className="text-lg text-gray-700 dark:text-gray-300">{items[current]}</p>
            ) : (
              items[current]
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow hover:bg-white"
      >
        <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-200" />
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow hover:bg-white"
      >
        <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-200" />
      </button>

      {/* Indicators */}
      <div className="flex justify-center gap-2 p-3">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-2 w-2 rounded-full ${i === current ? "bg-indigo-600" : "bg-gray-300"}`}
          />
        ))}
      </div>
    </div>
  );
}
