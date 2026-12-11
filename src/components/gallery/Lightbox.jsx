import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Full screen image viewer. items = array of gallery items, index = open item
export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, items.length, onClose, onChange]);

  if (!item) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/95 p-4" onClick={onClose}>
      <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-500">
        <X size={22} />
      </button>
      <button
        type="button"
        aria-label="Previous image"
        onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }}
        className="absolute left-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-500 sm:left-6"
      >
        <ChevronLeft size={24} />
      </button>
      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.title} className="max-h-[78vh] w-auto max-w-full rounded-lg object-contain" />
        <figcaption className="mt-3 text-center text-sm text-white/80">{item.title}</figcaption>
      </figure>
      <button
        type="button"
        aria-label="Next image"
        onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }}
        className="absolute right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-500 sm:right-6"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
