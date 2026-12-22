import EditorialSection from '@/components/EditorialSection';
import CredentialsGallery, { type FormattedCredential } from '@/components/CredentialsGallery';
import { education } from '@/content/education';
import { formatTypography } from '@/lib/typography';

export default function About() {
  const formattedCredentials: FormattedCredential[] = education.map((item) => {
    const metaParts = [item.year, item.hours].filter(Boolean);
    const subtitleParts = [item.institution, item.kind, item.note].filter(Boolean);
    const key = `${item.year}-${item.scan ?? item.title}`;

    return {
      key,
      year: item.year,
      meta: formatTypography(metaParts.join(' · ')),
      title: formatTypography(item.title),
      institution: formatTypography(item.institution),
      subtitle: formatTypography(subtitleParts.join('. ')),
      featured: Boolean(item.featured),
      scan: item.scan,
      thumb: item.thumb,
      width: item.width,
      height: item.height,
      alt: formatTypography(`${item.kind ?? 'Документ об образовании'}: ${item.title}, ${item.institution}, ${item.year}`),
      openLabel: formatTypography(`Открыть документ: ${item.title}, ${item.institution}, ${item.year}`),
    };
  });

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

      {/* Образование и сертификация: список из src/content/education.ts. Пустой — блока нет */}
      {formattedCredentials.length > 0 && (
        <CredentialsGallery
          items={formattedCredentials}
          featuredHeading={formatTypography('Базовое образование')}
          gridHeading={formatTypography('Переподготовка и повышение квалификации')}
          openAction={formatTypography('Открыть документ')}
          securityNote={formatTypography('На копиях документов скрыты номера бланков, регистрационные номера, QR-коды и подписи.')}
          modalNote={formatTypography('Номера бланков, регистрационные номера, QR-коды и подписи скрыты в целях безопасности.')}
        />
      )}
    </EditorialSection>
  );
}
