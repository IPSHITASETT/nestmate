import { Poppins, Montserrat, Playfair_Display, Dancing_Script } from "next/font/google";

export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-poppins',
});

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-montserrat',
});

export const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-playfair',
});

export const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '700'],
});