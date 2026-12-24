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

// Light is the default for everyone; dark is opt-in through the toggle. Runs
// before paint so a returning dark-theme visitor never sees the light default.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.remove('light')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`light ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
