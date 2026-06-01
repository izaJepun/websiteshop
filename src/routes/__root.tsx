import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { CartProvider } from '@/context/CartContext'
import { Navbar } from '@/components/Navbar'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ThreadCo — Premium Clothing' },
      { name: 'description', content: 'Shop the latest clothing, sneakers, and accessories at ThreadCo.' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-white text-gray-900">
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
        <Scripts />
      </body>
    </html>
  )
}
