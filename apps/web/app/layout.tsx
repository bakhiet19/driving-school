export const metadata = {
    title: 'مدرسة السواقة',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" dir="ltr">
            <body>{children}</body>
        </html>
    )
}