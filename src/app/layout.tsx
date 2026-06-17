import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MIRRO - Premium Telegram Mini App',
  description: 'Award-winning graphic design studio mini app',
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
  themeColor: '#0f0f1e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0f0f1e" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="MIRRO" />
        <script src="https://telegram.org/js/telegram-web-app.js"></script>
      </head>
      <body className="bg-mirro-darker text-gray-100">
        {children}
      </body>
    </html>
  )
}
