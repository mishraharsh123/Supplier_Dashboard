import './globals.css'

export const metadata = {
  title: 'Supplier Comparison Dashboard',
  description: 'Analyze supplier quotes with interactive heat maps and comprehensive rate analysis',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}