'use client';

import { useEffect, useRef, useState } from 'react';

export type FormattedCredential = {
  key: string;
  year: string;
  hours?: string;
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
  listHeading: string;
  openAction: string;
  modalNote: string;
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="2 0 14 10"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="arrow-link h-[0.6em] w-[0.83125em] group-hover:translate-x-1"
    >
      <path d="M3 5h12M11 1l4 4-4 4" vectorEffect="non-scaling-stroke" />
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

// Спокойный журнальный список документов под стиль «Проектов» (без тяжёлых рамок-карточек).
// Все строки уже прошли formatTypography на сервере (src/app/education/page.tsx):
// типограф в клиентский компонент не импортируем (правило в CLAUDE.md).
export default function CredentialsGallery({
  items,
  featuredHeading,
  listHeading,
  openAction,
  modalNote,
}: CredentialsGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const viewable = items.filter((item) => Boolean(item.scan));
  const groups = [
    { heading: featuredHeading, rows: items.filter((item) => item.featured) },
    { heading: listHeading, rows: items.filter((item) => !item.featured) },
  ].filter((group) => group.rows.length > 0);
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
    <div className="max-w-5xl">
      {groups.map((group, groupIndex) => (
        <div key={group.heading} className={groupIndex > 0 ? 'mt-10 md:mt-12' : undefined}>
          <h2 className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-muted mb-4">
            {group.heading}
          </h2>
          <ul className="border-b border-rule">
            {group.rows.map((item) => {
              const rowBody = (
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 md:gap-10 py-4 md:py-5">
                  {/* Год и объём */}
                  <div className="sm:w-28 md:w-32 shrink-0 sm:pt-1.5">
                    <span className="block font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ink tabular-nums">
                      {item.year}
                    </span>
                    {item.hours && (
                      <span className="block mt-1 font-sans text-xs text-muted font-light whitespace-nowrap">
                        {item.hours}
                      </span>
                    )}
                  </div>

                  {/* Название, организация и действие */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-2xl md:text-[28px] leading-snug text-ink text-pretty transition-colors duration-200 group-hover:text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm md:text-[15px] text-muted font-light leading-relaxed max-w-2xl">
                      {item.subtitle}
                    </p>
                    {item.scan && (
                      <span className="mt-3 inline-flex items-center gap-2 text-sm text-forest font-light">
                        <span className="link-part whitespace-nowrap">{openAction}</span>
                        <ArrowRightIcon />
                      </span>
                    )}
                  </div>

                  {/* Небольшой спокойный скан без тяжёлой рамки-карточки */}
                  {item.scan && (
                    <div className="w-32 sm:w-32 md:w-36 shrink-0 self-start overflow-hidden">
                      <img
                        src={item.thumb ?? item.scan}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        width={item.width}
                        height={item.height}
                        className="max-h-24 md:max-h-28 w-auto max-w-full sm:ml-auto object-contain border border-rule transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                </div>
              );

              return (
                <li key={item.key} className="reveal border-t border-rule min-w-0">
                  {item.scan ? (
                    <button
                      type="button"
                      onClick={(e) => openByKey(item.key, e.currentTarget)}
                      aria-label={item.openLabel}
                      className="group block w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-forest"
                    >
                      {rowBody}
                    </button>
                  ) : (
                    <div>{rowBody}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}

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
