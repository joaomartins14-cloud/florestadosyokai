import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Inter, Noto_Serif_JP } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const notoSerifJp = Noto_Serif_JP({
  variable: '--font-noto-serif-jp',
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Floresta dos Yokai — Equipe Minori',
  description:
    'Uma experiência web imersiva pela Floresta dos Yokai de Assaí: oito estações onde a mitologia japonesa encontra a Mata Atlântica. Cultivando Memória, Florescendo Futuro.',
  generator: 'v0.app',
}

export const viewport = {
  themeColor: '#0d1b0f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${notoSerifJp.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <audio autoPlay loop>
          <source src="/audio/musica.mpeg" type="audio/mpeg"/>
        </audio>

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
