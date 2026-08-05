import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { profile } from '@/lib/data';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${profile.name} — ${profile.role}`,
  description: profile.metaDescription,
  authors: [{ name: profile.name }],
  keywords: [
    'Frontend Developer',
    'Design Systems',
    'Micro-frontends',
    'Web Performance',
    'React',
    'TypeScript',
    'Dio Adhita Saputra',
  ],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.metaDescription,
    url: SITE_URL,
    siteName: profile.name,
    locale: 'en_US',
    type: 'profile',
  },
  alternates: { canonical: '/' },
};

// Dark is the default for everyone; light is opt-in through the toggle, so the
// system preference is deliberately not consulted. Runs before paint so a
// returning light-theme visitor never sees the dark default flash.
const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
