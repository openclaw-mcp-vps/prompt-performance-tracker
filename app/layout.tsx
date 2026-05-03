import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Performance Tracker — A/B Test AI Prompts with Success Metrics',
  description: 'Track prompt performance across different AI models with success rate analytics. Built for AI product teams and prompt engineers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="81bf3d4d-828b-493e-9bbd-e6fe2f5fff8f"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
