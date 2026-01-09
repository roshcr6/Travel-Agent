import type { Metadata, Viewport } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
};

export const metadata: Metadata = {
  title: 'TripStruct AI - Intelligent Travel Planning',
  description: 'Convert messy travel notes into structured, prioritized, location-aware travel plans',
  keywords: ['travel', 'planning', 'AI', 'trip planner', 'travel assistant'],
  authors: [{ name: 'TripStruct Team' }],
  manifest: '/manifest.json',
  openGraph: {
    title: 'TripStruct AI',
    description: 'Intelligent Travel Planning Assistant',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1d1d1f',
              color: '#f5f5f7',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              padding: '16px',
            },
            success: {
              iconTheme: {
                primary: '#0071e3',
                secondary: '#f5f5f7',
              },
            },
            error: {
              iconTheme: {
                primary: '#ff3b30',
                secondary: '#f5f5f7',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
