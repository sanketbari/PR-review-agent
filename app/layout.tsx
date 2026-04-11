import './globals.css'
import Header from '../components/Header'

export const metadata = {
  title: 'MistryApp — Supply Chain',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container py-6">{children}</main>
      </body>
    </html>
  )
}
