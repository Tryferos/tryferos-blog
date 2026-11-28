import { Geist_Mono, Poppins } from 'next/font/google';
import localFont from 'next/font/local';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const wotfard = localFont({
  variable: '--font-wotfard',
  display: 'swap',
  src: [
    {
      path: '../app/fonts/wotfard-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/wotfard-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/fonts/wotfard-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const fontVariables = {
  poppins: poppins.variable,
  wotfard: wotfard.variable,
  geistMono: geistMono.variable,
};
