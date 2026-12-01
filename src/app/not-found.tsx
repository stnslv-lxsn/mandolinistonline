import type { Metadata } from 'next';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { formatTypography } from '@/lib/typography';

// Своя страница 404 вместо встроенной: у Next она по-английски, а весь видимый текст
// сайта — на русском. При output: 'export' из неё собирается out/404.html,
// его GitHub Pages отдаёт на любой несуществующий адрес. noindex Next ставит сам
export const metadata: Metadata = {
  title: formatTypography('Страница не найдена | Юлия Радионова'),
};

export default function NotFound() {
  return (
    <Layout anchorPrefix="/">
      <section className="px-6 md:px-12 pt-32 pb-24 md:pt-44 md:pb-32 max-w-3xl mx-auto">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-muted mb-6">
          Ошибка 404
        </p>
        <h1 className="font-serif text-3xl md:text-5xl leading-tight mb-6 text-ink text-balance">
          {formatTypography('Такой страницы нет')}
        </h1>
        <p className="text-base md:text-lg text-muted font-light leading-relaxed mb-10">
          {formatTypography('Возможно, ссылка устарела или в адресе опечатка. Всё о работе с Юлией — на главной странице.')}
        </p>
        <Link
          href="/"
          className="link inline-block font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-forest whitespace-nowrap"
        >
          На главную
        </Link>
      </section>
    </Layout>
  );
}
