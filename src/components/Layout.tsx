import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';
import { Starfield } from './Starfield';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="site-shell">
      <Starfield />
      <Header />
      <main className="site-main">{children}</main>
      <Footer />
    </div>
  );
}
