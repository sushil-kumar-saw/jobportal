import './globals.css'
import Header from './components/Header'

export const metadata = {
  title: 'JobPortal - Latest Government Jobs & Results',
  description: 'Stay updated with the latest government job notifications and results from various departments and organizations.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}