import './globals.css';
import { site } from '../site.config';

export const metadata = {
  title: `${site.fullName}, ${site.place} | Pure Veg Multi-Cuisine`,
  description: 'Pure veg dining amidst the greenery of Matheran. Thalis, Punjabi, Chinese, chaat and chai at Kapadia Market, near N’lord’s Garden.',
  robots: { index: false, follow: false }, // concept preview: keep it out of Google until the owner agrees
};

export const viewport = { themeColor: '#1D4A33' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Kaushan+Script&family=Mukta:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
