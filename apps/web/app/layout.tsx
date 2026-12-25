import './globals.css'
import Navbar from './Navbar'
import Providers from './providers'

export const metadata = {
    title: 'Fahrschule',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="de">
            <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
                <Providers>
                    <Navbar />
                    {children}
                </Providers>
            </body>
        </html>
    )
}