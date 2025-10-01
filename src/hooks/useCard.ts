import { useMemo } from "react";

export function useCard({ title, text }) {
  return useMemo(() => {
    return {
      title: title || "Card title",
      text: text || "Card description text goes here.",
    };
  }, [title, text]);
}