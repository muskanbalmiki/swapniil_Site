import { useEffect } from "react";

export default function Lightbox({ src, onClose }) {
  useEffect(() => {
    if (!src) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [src, onClose]);

  return (
    <div className={`lightbox ${src ? "open" : ""}`} onClick={onClose} role="dialog" aria-modal="true">
      <button aria-label="Close" onClick={onClose}>×</button>
      {src && <img src={src} alt="" onClick={(e) => e.stopPropagation()} />}
    </div>
  );
}
