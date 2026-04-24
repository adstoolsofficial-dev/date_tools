import './globals.css'

export const metadata = {
  title: 'أدوات التاريخ والعمر | Date Tool',
  description: 'أدوات التاريخ الشاملة وتطبيقات حساب العمر',
  icons: {
    icon: '/favicon.png', // هنا تضع مسار أيقونتك الموجودة في مجلد public
  },
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* استدعاء أيقونات FontAwesome وخطوط Google (Cairo) */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}