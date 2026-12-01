import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

interface LayoutProps {
  children: ReactNode;
  /** Префикс для пунктов меню: на главной якоря локальные, на других страницах нужен «/» */
  anchorPrefix?: string;
}

// Каркас страницы. Серверный: клиентская только шапка (Header), подвал собирается
// при сборке и может пользоваться типографом
export default function Layout({ children, anchorPrefix = '' }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink font-sans relative selection:bg-forest selection:text-paper">
      <Header anchorPrefix={anchorPrefix} />

      {/* flex-1: на короткой странице подвал прижат к низу окна, без светлой полосы под ним */}
      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
