import type { Metadata } from 'next';
import Link from 'next/link';
import Layout from '@/components/Layout';
import CredentialsGallery, { type FormattedCredential } from '@/components/CredentialsGallery';
import { education } from '@/content/education';
import { formatTypography } from '@/lib/typography';

export const metadata: Metadata = {
  title: formatTypography('Образование | Юлия Радионова'),
  description: formatTypography(
    'Дипломы и сертификаты Юлии Радионовой: магистратура по психологии в ЮФУ, профессиональная переподготовка по коучингу в НИУ «Высшая школа экономики», повышение квалификации.'
  ),
  alternates: { canonical: '/education' },
};

export default function EducationPage() {
  const formattedCredentials: FormattedCredential[] = education.map((item) => {
    const subtitleParts = [item.institution, item.kind, item.note].filter(Boolean);
    const metaParts = [item.year, item.hours].filter(Boolean);
    const key = `${item.year}-${item.scan ?? item.title}`;

    return {
      key,
      year: item.year,
      hours: item.hours ? formatTypography(item.hours) : undefined,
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
    <Layout anchorPrefix="/">
      <section className="px-6 md:px-12 pt-32 pb-24 md:pt-44 md:pb-32 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-muted mb-8">
          <span className="w-6 h-[1px] bg-muted/50" />
          Образование
        </div>

        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight md:leading-snug mb-5 max-w-4xl text-ink text-balance">
          {formatTypography('Дипломы и сертификаты')}
        </h1>

        <p className="text-base md:text-lg text-muted font-light leading-relaxed max-w-2xl mb-14 md:mb-16">
          {formatTypography(
            'Базовое психологическое образование, переподготовка и повышение квалификации. На копиях скрыты номера бланков, регистрационные номера, QR-коды и подписи.'
          )}
        </p>

        <CredentialsGallery
          items={formattedCredentials}
          featuredHeading={formatTypography('Базовое образование')}
          listHeading={formatTypography('Переподготовка и повышение квалификации')}
          openAction={formatTypography('Открыть копию')}
          modalNote={formatTypography('Номера бланков, регистрационные номера, QR-коды и подписи скрыты в целях безопасности.')}
        />

        <Link
          href="/"
          className="link inline-block mt-16 md:mt-20 font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-forest whitespace-nowrap"
        >
          На главную
        </Link>
      </section>
    </Layout>
  );
}
