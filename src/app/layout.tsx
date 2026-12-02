import '../globals.css';

import type { Metadata, Viewport } from 'next';
import { Geist, Lobster, Roboto_Mono } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { ReactNode, Suspense } from 'react';

import { DrawerProvider, ToastProvider } from '@/contexts';
import { Body, Scripting, Toasts, Wrapper } from '@/layout';

export const metadata: Metadata = {
  title: {
    template: `%s ⌁ Basalt`,
    default: 'Basalt',
  },
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

const sans = Geist({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-geist',
});

const mono = Roboto_Mono({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-roboto',
});

const serif = Lobster({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-lobster',
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Wrapper className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <DrawerProvider>
        <ToastProvider>
          <Body>
            <Scripting />
            <ThemeProvider>
              <Suspense fallback={null}>
                {children}
                <Toasts />
              </Suspense>
            </ThemeProvider>
          </Body>
        </ToastProvider>
      </DrawerProvider>
    </Wrapper>
  );
}
