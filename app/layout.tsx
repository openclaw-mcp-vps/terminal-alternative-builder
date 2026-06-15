import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Terminal Builder — Bloomberg Alternatives for Any Niche',
  description: 'No-code platform to create specialized financial and data terminals for specific industries using APIs and custom data sources.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d82aba85-48ca-4c3d-ba57-83ef108a0487"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
