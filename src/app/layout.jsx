import './globals.css'

export const metadata = { title: 'Poster Maker', description: 'Mini design editor' }

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="p-6">
        <main>{children}</main>
      </body>
    </html>
  )
}
