import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { useLang } from "../../i18n/LanguageContext";

// Marco de navegador para capturas de escritorio.
export function BrowserFrame({ children, className = "" }) {
  return (
    <div className={`rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 shadow-lg ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
      </div>
      {children}
    </div>
  );
}

// Marco de teléfono para capturas móviles.
export function PhoneFrame({ children, className = "" }) {
  return (
    <div className={`rounded-[1.6rem] p-1.5 bg-neutral-900 shadow-xl ring-1 ring-neutral-700 ${className}`}>
      <div className="rounded-[1.25rem] overflow-hidden">{children}</div>
    </div>
  );
}

// Capturas en marcos, con pie de foto y vista ampliada (flechas y Esc).
export function Gallery({ images, name }) {
  const { tr, t } = useLang();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  const desktop = images.map((img, i) => ({ ...img, i })).filter((img) => img.kind !== "mobile");
  const mobile = images.map((img, i) => ({ ...img, i })).filter((img) => img.kind === "mobile");

  const Shot = ({ img }) => (
    <figure>
      <button type="button" onClick={() => setOpen(img.i)} className="block w-full cursor-zoom-in" aria-label={tr(img.caption)}>
        {img.kind === "mobile" ? (
          <PhoneFrame>
            <img src={img.src} alt={`${name}: ${tr(img.caption)}`} loading="lazy" className="w-full h-auto" />
          </PhoneFrame>
        ) : (
          <BrowserFrame>
            <img src={img.src} alt={`${name}: ${tr(img.caption)}`} loading="lazy" className="w-full h-auto" />
          </BrowserFrame>
        )}
      </button>
      <figcaption className="mt-3 text-sm text-neutral-500 dark:text-neutral-400 text-center">{tr(img.caption)}</figcaption>
    </figure>
  );

  const current = open !== null ? images[open] : null;

  return (
    <>
      <div className="grid gap-10">
        {desktop.map((img) => (
          <Shot key={img.src} img={img} />
        ))}
        {mobile.length > 0 && (
          <div className="grid grid-cols-2 gap-6 max-w-lg mx-auto w-full">
            {mobile.map((img) => (
              <Shot key={img.src} img={img} />
            ))}
          </div>
        )}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
          aria-label={tr(current.caption)}
        >
          <button className="absolute top-4 right-4 text-white text-2xl p-2" onClick={() => setOpen(null)} aria-label={t("close")}>
            <FiX />
          </button>
          {images.length > 1 && (
            <>
              <button
                className="absolute left-2 md:left-6 text-white text-3xl p-2"
                onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }}
                aria-label="←"
              >
                <FiChevronLeft />
              </button>
              <button
                className="absolute right-2 md:right-6 text-white text-3xl p-2"
                onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }}
                aria-label="→"
              >
                <FiChevronRight />
              </button>
            </>
          )}
          <figure className="max-w-6xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={current.src}
              alt={tr(current.caption)}
              className={`rounded-xl h-auto max-h-[82vh] object-contain ${current.kind === "mobile" ? "w-auto" : "w-full"}`}
            />
            <figcaption className="mt-3 text-sm text-neutral-300 text-center">{tr(current.caption)}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
