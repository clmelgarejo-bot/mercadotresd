import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
const GA_MEASUREMENT_ID="G-3GRLX5ZDGZ";
export const metadata: Metadata = {
  title: "Mercado TresD | Impresión 3D en Biobío",
  description: "Productos impresos en 3D, regalos y diseños personalizados. Cotiza por WhatsApp.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="es"><body>{children}<Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive"/><Script id="google-analytics" strategy="afterInteractive">{`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_MEASUREMENT_ID}');
  `}</Script></body></html>;
}
