import React, { ReactNode } from 'react';
import { formatTypography } from '@/lib/typography';

interface EditorialSectionProps {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
  className?: string;
}

export default function EditorialSection({ id, number, title, children, className = '' }: EditorialSectionProps) {
  return (
    // Без линии между разделами: внутри «Запросов» и «Проектов» свои линии, и вместе
    // они путали, где кончается раздел. Разделы отделяет отступ и подпись «01 / …»
    <section id={id} className={`px-6 md:px-12 py-10 md:py-12 scroll-mt-8 max-w-[1400px] mx-auto ${className}`}>
      {/* Боковая колонка с подписью — только с xl. Фиксированная ширина 17rem (272px) вмещает
          даже «05 / ОБРАЗОВАНИЕ» с разрядкой 0.2em без заезда на текст соседней колонки
          и держит единую вертикальную линию во всех разделах */}
      <div className="grid grid-cols-1 xl:grid-cols-[17rem_1fr] gap-5 xl:gap-10">

        {/* Левая колонка (Навигация/Заголовок) */}
        <div className="min-w-0">
          <div className="reveal xl:sticky xl:top-32 flex items-center gap-4 whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em] text-muted">
            <span className="w-6 h-[1px] shrink-0 bg-muted/50"></span>
            {/* Номер не отрывается от косой черты: «01 /» не распадается на две строки */}
            {number}&nbsp;/ {formatTypography(title)}
          </div>
        </div>

        {/* Правая колонка (Контент) */}
        <div className="min-w-0">
          {children}
        </div>

      </div>
    </section>
  );
}
