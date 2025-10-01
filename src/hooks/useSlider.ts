import { useState, useCallback } from "react";
type UseSliderProps = {
  length: number;
};
export function useSlider({ length }: UseSliderProps) {
  const [current, setCurrent] = useState<number>(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % length);
  }, [length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + length) % length);
  }, [length]);

  const goTo = useCallback((index: number) => {
    if (index >= 0 && index < length) setCurrent(index);
  }, [length]);

  return { current, next, prev, goTo };
}
