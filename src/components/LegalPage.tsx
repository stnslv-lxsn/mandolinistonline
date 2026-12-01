import Link from 'next/link';
import Layout from '@/components/Layout';
import { OPERATOR, type LegalCell, type LegalSection } from '@/content/legal';
import { formatTypography } from '@/lib/typography';

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
  /** Дата редакции: «1 декабря 2026 г.» */
  updated: string;
}

function Cell({ cell }: { cell: LegalCell }) {
  if (typeof cell === 'string') return <>{formatTypography(cell)}</>;
  return (
    <a href={cell.href} target="_blank" rel="noopener noreferrer" className="link text-forest">
      {cell.text}
    </a>
  );
}

// Общая вёрстка юридических страниц: узкая колонка текста, крупный заголовок,
// дата редакции. Пока реквизиты не заполнены — плашка-предупреждение сверху
export default function LegalPage({ title, sections, updated }: LegalPageProps) {
  return (
    <Layout anchorPrefix="/">
      <article className="px-6 md:px-12 pt-32 pb-24 md:pt-40 md:pb-32 max-w-3xl mx-auto">
        {!OPERATOR.ready && (
          <p className="mb-10 border border-rule px-5 py-4 text-sm text-muted">
            {formatTypography('Черновик: реквизиты оператора ещё не заполнены, страница закрыта от поисковиков.')}
          </p>
        )}
        <h1 className="font-serif text-3xl md:text-5xl leading-tight mb-4 text-ink text-balance">
          {formatTypography(title)}
        </h1>
        <p className="text-sm text-muted mb-12">
          {formatTypography(`Редакция от ${updated}`)}
        </p>

        {sections.map((section) => (
          <section key={section.heading} className="mb-10">
            <h2 className="font-serif text-xl md:text-2xl mb-4 text-ink">
              {formatTypography(section.heading)}
            </h2>
            <div className="flex flex-col gap-4 text-base text-muted leading-relaxed">
              {section.paragraphs?.map((p) => <p key={p}>{formatTypography(p)}</p>)}
              {section.list && (
                <ul className="flex flex-col gap-2 pl-5 list-disc marker:text-rule">
                  {section.list.map((item) => <li key={item}>{formatTypography(item)}</li>)}
                </ul>
              )}
              {section.table && (
                <>
                  {/* Телефон: каждая строка таблицы — карточка с подписями, четыре колонки
                      на 320 px не помещаются. С md — обычная таблица */}
                  <div className="md:hidden flex flex-col">
                    {section.table.rows.map((row, r) => (
                      <dl key={r} className="border-t border-b border-rule py-3 grid grid-cols-[7.5rem_1fr] gap-x-4 gap-y-2 text-sm">
                        {row.map((cell, c) => (
                          <div key={c} className="contents">
                            <dt className="text-ink">{section.table!.head[c]}</dt>
                            <dd><Cell cell={cell} /></dd>
                          </div>
                        ))}
                      </dl>
                    ))}
                  </div>
                  <table className="hidden md:table w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-rule">
                        {section.table.head.map((h) => (
                          <th key={h} scope="col" className="py-2 pr-4 font-semibold text-ink align-bottom">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, r) => (
                        <tr key={r} className="border-b border-rule">
                          {row.map((cell, c) => (
                            <td key={c} className="py-3 pr-4 align-top"><Cell cell={cell} /></td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
              {section.after?.map((p) => <p key={p}>{formatTypography(p)}</p>)}
            </div>
          </section>
        ))}

        <Link
          href="/"
          className="link inline-block mt-6 font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-forest whitespace-nowrap"
        >
          На главную
        </Link>
      </article>
    </Layout>
  );
}
