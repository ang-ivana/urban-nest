import { useMemo } from "react";

export function useProduct({ title, text, price, oldPrice, image }) {
  return useMemo(() => {
    return {
      title: title || "Card title",
      text: text ?? null,
      price: price || "Price goes here",
      oldPrice: oldPrice ?? null,
      image: image || "image"
    };
  }, [title, text, price, oldPrice, image]);
}