import type { Metadata, Viewport } from 'next';
import { profile } from '@/lib/portfolio';
import { ScrollRuler } from '@/components/scroll-ruler';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: 'Mohamed El Messaadi | Backend Developer',
  description: 'Backend Developer and 1337 student in Ben Guerir, Morocco. Explore my work in HTTP servers, secure APIs, and containerized infrastructure.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'en_US', url: profile.url, siteName: profile.name, title: 'Mohamed El Messaadi | Backend Developer', description: 'HTTP servers, Unix processes, and application backends.', images: [{ url: '/social-card.png', width: 1200, height: 630, alt: 'Mohamed El Messaadi | Backend Developer. HTTP servers and application backends.' }] },
  twitter: { card: 'summary_large_image', title: 'Mohamed El Messaadi | Backend Developer', description: 'HTTP servers, secure APIs, and containerized infrastructure.', images: ['/social-card.png'] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: '#111110', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="portfolio-page">{children}<ScrollRuler /></body></html>;
}
