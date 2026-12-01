import { OPERATOR } from '@/content/legal';
import { personName } from '@/lib/site';
import { formatTypography } from '@/lib/typography';

// Подвал: документы о персональных данных, реквизиты и оговорка об оферте.
// Тёмный на всю ширину окна — оттенок текста сайта, сильно темнее. Поля как у шапки,
// чтобы края подвала совпадали с логотипом и меню на любой ширине
export default function Footer() {
  // Год сборки. Для знака © это и есть нужный год — год последней публикации сайта
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-deep text-white/60 text-[11px] leading-5">
      <div className="px-6 md:px-12 pt-2.5 flex flex-wrap items-center gap-x-5 md:gap-x-8 gap-y-0.5">
        <span className="whitespace-nowrap">© {year} {personName}</span>
        <a href="/privacy" className="link whitespace-nowrap hover:text-white">
          <span className="hidden sm:inline">Политика персональных данных</span>
          <span className="sm:hidden">Персональные данные</span>
        </a>
        <a href="/cookies" className="link whitespace-nowrap hover:text-white">
          <span className="hidden sm:inline">Политика cookie</span>
          <span className="sm:hidden">Cookie</span>
        </a>
        {/* Подпись создателей сайта — справа. На телефоне подписи ссылок короче, чтобы
            ряд уместился в две строки */}
        <span className="whitespace-nowrap sm:ml-auto">Сайт — Stoik</span>
      </div>

      {/* Реквизиты исполнителя (закон о защите прав потребителей, ст. 9) появляются,
          когда заполнен OPERATOR в src/content/legal.ts. Оговорка об оферте — на случай,
          если описание форматов работы примут за публичную оферту (ст. 437 ГК РФ) */}
      <p className="px-6 md:px-12 pb-2.5 text-white/50">
        {OPERATOR.ready && <>{formatTypography(`${OPERATOR.name}, ${OPERATOR.requisites}.`)} </>}
        {formatTypography('Информация на сайте не является публичной офертой.')}
      </p>
    </footer>
  );
}
