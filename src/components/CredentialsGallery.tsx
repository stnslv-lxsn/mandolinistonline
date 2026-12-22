'use client';

import { useEffect, useRef, useState } from 'react';

export type FormattedCredential = {
  key: string;
  year: string;
  meta: string;
  title: string;
  institution: string;
  subtitle: string;
  featured: boolean;
  scan?: string;
  thumb?: string;
  width?: number;
  height?: number;
  alt: string;
  openLabel: string;
};

interface CredentialsGalleryProps {
  items: FormattedCredential[];
  featuredHeading: string;
  gridHeading: string;
  openAction: string;
  securityNote: string;
  modalNote: string;
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 10"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="arrow-link h-[0.6em] w-[0.95em] group-hover:translate-x-1"
    >
      <path d="M1 5h14M11 1l4 4-4 4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function ChevronIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={dir === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

// Галерея дипломов и сертификатов в паспарту под стиль сайта.
// Все строки уже прошли formatTypography на сервере (About.tsx):
// типограф в клиентский компонент не импортируем (правило в CLAUDE.md).
export default function CredentialsGallery({
  items,
  featuredHeading,
  gridHeading,
  openAction,
  securityNote,
  modalNote,
}: CredentialsGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const viewable = items.filter((item) => Boolean(item.scan));
  const featuredItems = items.filter((item) => item.featured);
  const regularItems = items.filter((item) => !item.featured);
  const isOpen = activeIndex !== null;

  const openByKey = (key: string, el: HTMLButtonElement) => {
    const idx = viewable.findIndex((item) => item.key === key);
    if (idx === -1) return;
    triggerRef.current = el;
    setActiveIndex(idx);
  };

  const close = () => {
    dialogRef.current?.close();
    setActiveIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const step = (delta: number) => {
    setActiveIndex((prev) => {
      if (prev === null || viewable.length === 0) return prev;
      return (prev + delta + viewable.length) % viewable.length;
    });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? prev : (prev + 1) % viewable.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? prev : (prev - 1 + viewable.length) % viewable.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, viewable.length]);

  const active = activeIndex !== null ? viewable[activeIndex] : null;

  return (
    <div className="mt-14 md:mt-20">
      {/* Базовое образование — крупная карточка в духе первого экрана (портрет слева, текст справа) */}
      {featuredItems.length > 0 && (
        <div className="mb-12 md:mb-14">
          <h3 className="reveal font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-muted mb-5">
            {featuredHeading}
          </h3>
          <div className="flex flex-col gap-6">
            {featuredItems.map((item) => {
              const cardContent = (
                <div className="grid grid-cols-1 md:grid-cols-[minmax(0,46%)_1fr] border border-forest/25 bg-white/45 transition-colors duration-300 group-hover:border-forest/55">
                  {item.scan && (
                    <div className="flex items-center justify-center bg-white/75 p-4 md:p-6 border-b border-rule md:border-b-0 md:border-r">
                      <img
                        src={item.thumb ?? item.scan}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        width={item.width}
                        height={item.height}
                        className="max-h-72 md:max-h-80 w-auto max-w-full object-contain shadow-[0_2px_14px_rgba(23,38,58,0.09)] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                  <div className="flex flex-col justify-center gap-3 p-6 md:px-10 md:py-8 text-left min-w-0">
                    <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-forest">
                      {item.meta}
                    </span>
                    <h4 className="font-serif text-2xl md:text-3xl leading-snug text-ink text-pretty">
                      {item.title}
                    </h4>
                    <p className="text-sm md:text-base text-muted font-light leading-relaxed">
                      {item.subtitle}
                    </p>
                    {item.scan && (
                      <span className="mt-2 inline-flex items-center gap-2 text-sm text-forest font-light">
                        <span className="link-part whitespace-nowrap">{openAction}</span>
                        <ArrowRightIcon />
                      </span>
                    )}
                  </div>
                </div>
              );

              return item.scan ? (
                <button
                  key={item.key}
                  type="button"
                  onClick={(e) => openByKey(item.key, e.currentTarget)}
                  aria-label={item.openLabel}
                  className="reveal group block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-forest"
                >
                  {cardContent}
                </button>
              ) : (
                <div key={item.key} className="reveal">
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Переподготовка и повышение квалификации — ровная сетка 3×2 на десктопе, 2×3 на планшете */}
      {regularItems.length > 0 && (
        <div>
          <h3 className="reveal font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-muted mb-5">
            {gridHeading}
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9 md:gap-x-7 md:gap-y-10">
            {regularItems.map((item) => {
              const inner = (
                <>
                  {item.scan && (
                    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border border-rule bg-white/70 p-3 md:p-4 transition-colors duration-300 group-hover:border-forest/45">
                      <img
                        src={item.thumb ?? item.scan}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        width={item.width}
                        height={item.height}
                        className="max-h-full max-w-full w-auto h-auto object-contain shadow-[0_1px_10px_rgba(23,38,58,0.08)] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </div>
                  )}
                  <div className="mt-3.5 flex flex-col gap-1 min-w-0">
                    <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
                      {item.meta}
                    </span>
                    <h4 className="font-serif text-xl md:text-[22px] leading-snug text-ink text-pretty transition-colors duration-200 group-hover:text-forest">
                      {item.title}
                    </h4>
                    <p className="text-[13px] md:text-sm text-muted font-light leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </>
              );

              return (
                <li key={item.key} className="reveal min-w-0">
                  {item.scan ? (
                    <button
                      type="button"
                      onClick={(e) => openByKey(item.key, e.currentTarget)}
                      aria-label={item.openLabel}
                      className="group block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-forest"
                    >
                      {inner}
                    </button>
                  ) : (
                    <div>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="reveal mt-8 text-xs text-muted/80 font-light leading-relaxed max-w-2xl">
        {securityNote}
      </p>

      {/* Полноэкранный просмотр документа (нативный <dialog>: ловушка фокуса, Escape и top-layer) */}
      <dialog
        ref={dialogRef}
        aria-label={active?.title}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-deep/94 p-0 text-white backdrop:bg-transparent backdrop-blur-xs open:flex open:flex-col"
      >
        {active && active.scan && activeIndex !== null && (
          <>
            {/* Верхняя панель */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8 border-b border-white/10 text-[11px] uppercase tracking-[0.18em]">
              <span className="text-white/70 whitespace-nowrap tabular-nums">
                {activeIndex + 1} / {viewable.length}
              </span>
              <div className="flex items-center gap-5 md:gap-7">
                <a
                  href={active.scan}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-white/80 hover:text-white whitespace-nowrap"
                >
                  Открыть отдельно
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={close}
                  aria-label="Закрыть просмотр"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 text-white/85 transition-colors hover:border-white/60 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            {/* Область документа */}
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
              className="relative flex flex-1 min-h-0 items-center justify-center px-4 py-5 md:px-16 md:py-8"
            >
              {viewable.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Предыдущий документ"
                  className="absolute left-3 md:left-6 z-10 flex h-10 w-10 md:h-11 md:w-11 cursor-pointer items-center justify-center border border-white/20 bg-ink-deep/70 text-white/85 transition-colors hover:border-white/60 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronIcon dir="left" />
                </button>
              )}

              <img
                src={active.scan}
                alt={active.alt}
                className="max-h-full max-w-full object-contain shadow-[0_12px_48px_rgba(0,0,0,0.45)]"
              />

              {viewable.length > 1 && (
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Следующий документ"
                  className="absolute right-3 md:right-6 z-10 flex h-10 w-10 md:h-11 md:w-11 cursor-pointer items-center justify-center border border-white/20 bg-ink-deep/70 text-white/85 transition-colors hover:border-white/60 hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ChevronIcon dir="right" />
                </button>
              )}
            </div>

            {/* Подпись под документом */}
            <div className="border-t border-white/10 px-5 py-4 md:px-8 text-center">
              <p className="font-serif text-lg md:text-2xl leading-snug text-white text-balance">
                {active.title}
              </p>
              <p className="mt-1 text-xs md:text-sm text-white/70 font-light">
                {active.institution} · {active.meta}
              </p>
              <p className="mt-1.5 text-[11px] text-white/45 font-light">
                {modalNote}
              </p>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
