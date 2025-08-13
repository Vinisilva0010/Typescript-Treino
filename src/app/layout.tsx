import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeScript Mastery Dark Punk',
  description: 'Aprenda TypeScript com estilo dark punk futurista',
  generator: 'Next.js',
  manifest: '/manifest.json',
  keywords: ['typescript', 'javascript', 'programming', 'learning', 'dark', 'punk', 'neon'],
  authors: [
    { name: 'TypeScript Mastery Team' },
  ],
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  appleWebApp: {
    title: 'TS Mastery',
    statusBarStyle: 'black-translucent',
    capable: true,
  },
  openGraph: {
    title: 'TypeScript Mastery Dark Punk',
    description: 'Aprenda TypeScript com estilo dark punk futurista',
    url: 'https://typescript-mastery-dark-punk.vercel.app',
    siteName: 'TypeScript Mastery',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'TypeScript Mastery Dark Punk',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TypeScript Mastery Dark Punk',
    description: 'Aprenda TypeScript com estilo dark punk futurista',
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#8b5cf6',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <meta name="application-name" content="TS Mastery" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="TS Mastery" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#8b5cf6" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icons/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/icon-180x180.png" />
        <link rel="apple-touch-icon" sizes="167x167" href="/icons/icon-167x167.png" />
        
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#8b5cf6" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-dark-bg text-white antialiased">
        <div className="relative min-h-screen">
          {/* Grid Background */}
          <div className="fixed inset-0 cyber-grid opacity-20 pointer-events-none" 
               style={{ 
                 backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                 backgroundSize: '50px 50px'
               }}>
          </div>
          
          {/* Main Content */}
          <main className="relative z-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
