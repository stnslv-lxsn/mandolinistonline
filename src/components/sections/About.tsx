import EditorialSection from '@/components/EditorialSection';
import { education } from '@/content/education';
import { formatTypography } from '@/lib/typography';

export default function About() {
  return (
    <EditorialSection id="profile" number="01" title="Обо мне">
      {/* Журнальная цитата */}
      <h2 className="reveal font-serif text-3xl md:text-4xl lg:text-5xl leading-tight md:leading-snug mb-8 max-w-4xl text-ink text-balance">
        {formatTypography('Управленческую реальность я знаю изнутри: решения приходится принимать при неполной информации, расхождении интересов и высокой цене ошибки.')}
      </h2>

      {/* Две колонки текста */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 text-base leading-relaxed text-muted max-w-4xl font-light">
        <p className="reveal">
          {formatTypography("Двадцать лет в управлении и бизнесе. Последние шесть — в электронной коммерции: развитие направления продаж на маркетплейсах с оборотом более 900 млн рублей в год. Управление командами и коммерческими процессами — от ассортимента и контента до логистики и аналитики площадок.")}
        </p>
        <p className="reveal">
          {formatTypography("Психологическое образование с фокусом на краткосрочные и доказательные методы, подготовка в области коучинга, практика консультирования. Профессиональный интерес лежит на пересечении психологии и управления: что происходит с руководителем в момент сложного решения.")}
        </p>
      </div>

      {/* Образование: список из src/content/education.ts. Пустой — блока нет.
          Строки в духе «Проектов»: год слева, программа и заведение справа */}
      {education.length > 0 && (
        <div className="mt-12 md:mt-16 max-w-4xl">
          <h3 className="reveal font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-muted mb-4">
            Образование
          </h3>
          <ul>
            {education.map((item) => (
              <li key={`${item.year} ${item.title}`} className="reveal border-t border-rule py-4 md:py-5 flex flex-col md:flex-row gap-1 md:gap-8 min-w-0">
                <span className="font-sans text-sm text-muted md:w-32 shrink-0 whitespace-nowrap md:pt-1">
                  {item.year}
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-xl md:text-2xl leading-snug text-ink text-pretty">
                    {formatTypography(item.title)}
                  </p>
                  <p className="mt-1 text-sm md:text-base text-muted font-light leading-relaxed">
                    {formatTypography(item.kind ? `${item.institution}. ${item.kind}` : item.institution)}
                  </p>
                  {item.scan && (
                    <a
                      href={item.scan}
                      target="_blank"
                      rel="noopener"
                      className="link mt-2 inline-block text-sm text-forest font-light whitespace-nowrap"
                    >
                      Смотреть документ
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </EditorialSection>
  );
}
