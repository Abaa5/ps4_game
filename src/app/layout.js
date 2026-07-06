import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({ 
  subsets: ["arabic"], 
  weight: ['400', '500', '700', '900'],
  display: 'swap'
});

export const metadata = {
  title: "مكتبة ألعاب بلايستيشن | PSPKG Clone",
  description: "أفضل موقع لتحميل ألعاب PS5, PS4, PS3 بصيغة PKG بروابط مباشرة وداعمة للاستكمال.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.className}>
        {children}
      </body>
    </html>
  );
}
