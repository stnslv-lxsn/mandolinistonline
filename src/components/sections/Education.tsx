import Link from 'next/link';
import EditorialSection from '@/components/EditorialSection';
import { education } from '@/content/education';
import { formatTypography } from '@/lib/typography';

// Компактный анонс на главной между «04 / Проекты» и «06 / Контакты».
// Сами дипломы и сертификаты вынесены на отдельную страницу /education,
// чтобы главная оставалась лёгкой и спокойной — как с /podcast.
export default function Education() {
  if (education.length === 0) return null;

  return (
    <EditorialSection id="education" number="05" title="Образование">
      <div className="reveal max-w-3xl">
        <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-3 text-ink text-balance">
          {formatTypography('Психология, коучинг и управление')}
        </h2>
        <p className="text-base md:text-lg text-muted font-light leading-relaxed mb-4 max-w-2xl">
          {formatTypography('Магистратура ЮФУ с отличием, переподготовка в НИУ «Высшая школа экономики», профильные программы по ОРКТ и ДПДГ — 7 документов с копиями.')}
        </p>
        <Link
          href="/education"
          className="group inline-flex items-center gap-2 text-base md:text-lg text-forest font-light leading-relaxed"
        >
          <span className="link-part whitespace-nowrap">{formatTypography('Смотреть документы')}</span>
          <svg
            aria-hidden="true"
            viewBox="2 0 14 10"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="arrow-link h-[0.6em] w-[0.83125em] transition-transform duration-300 group-hover:translate-x-1"
          >
            <path d="M3 5h12M11 1l4 4-4 4" vectorEffect="non-scaling-stroke" />
          </svg>
        </Link>
      </div>
    </EditorialSection>
  );
}
