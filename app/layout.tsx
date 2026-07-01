import type { Metadata } from 'next';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/globals.scss';

export const metadata: Metadata = {
  title: 'Seema Devi | Frontend Developer',
  description: 'Portfolio of Seema Devi — frontend developer with modern UI, animation, and contact integration.',
  keywords: 'frontend developer, portfolio, next.js, bootstrap, react, scss',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
