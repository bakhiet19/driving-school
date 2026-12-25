import './globals.css'
export const metadata = {
    title: 'driving school',
}



export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" dir="ltr">
            <body>{children}</body>
        </html>
    )
}