import type { Metadata } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import { personName, positioning, searchKeywords, searchRoles, siteUrl } from "@/lib/site";
import { formatTypography } from "@/lib/typography";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["cyrillic", "latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Заголовок — самое весомое для поиска место на странице: в нём имя и то, как Юлию
// ищут («бизнес-психолог», «коуч»). Список слов — searchRoles в src/lib/site.ts
const title = formatTypography(`${personName} — ${searchRoles.join(', ')}`);
const siteName = formatTypography(personName);

// «Бизнес-консультант, бизнес-психолог и коуч» — из того же списка
const rolesSentence = searchRoles.length > 1
  ? `${searchRoles.slice(0, -1).join(', ')} и ${searchRoles.at(-1)}`
  : searchRoles.join('');

// Описание уходит и в превью ссылок в мессенджерах и соцсетях, поэтому тоже через типограф.
// Картинку превью Next берёт из opengraph-image.jpg рядом с этим файлом
const description = formatTypography(
  `${rolesSentence.charAt(0).toUpperCase()}${rolesSentence.slice(1)}. ${positioning}`,
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: searchKeywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`scroll-smooth h-full antialiased ${cormorant.variable} ${montserrat.variable}`}>
      <body className="min-h-full flex flex-col font-sans">
        {/* Фото первого экрана — самый крупный элемент страницы. Без предзагрузки браузер
            узнаёт о нём, только добравшись до разметки Hero; так загрузка стартует сразу.
            Файл тот же, что в версии Егора: public/portrait.webp. React сам поднимает тег в <head> */}
        <link rel="preload" as="image" type="image/webp" href="/portrait.webp" fetchPriority="high" />
        {children}
      </body>
    </html>
  );
}
