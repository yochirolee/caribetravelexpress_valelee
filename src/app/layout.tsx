import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title:
    "Caribe Travel Express and Services Inc | Conectamos el Caribe con Latinoamérica",
  description:
    "Transporte marítimo de carga entre el Caribe y América Latina. Cotiza tus envíos y descubre rutas y cobertura.",
  openGraph: {
    title:
      "Caribe Travel Express and Services Inc | Conectamos el Caribe con Latinoamérica",
    description:
      "Transporte marítimo de carga entre el Caribe y América Latina. Cotiza tus envíos y descubre rutas y cobertura.",
    url: "https://www.caribetravelexpressandservices.com",
    type: "website",
    images: [{ url: "/images/ocean1.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Caribe Travel Express and Services Inc | Conectamos el Caribe con Latinoamérica",
    description:
      "Transporte marítimo de carga entre el Caribe y América Latina. Cotiza tus envíos y descubre rutas y cobertura.",
    images: ["/images/ocean1.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} bg-white text-slate-800 antialiased`}>
       
        <main>{children}</main>
     
      </body>
    </html>
  );
}
