import type { Metadata } from "next";
import {
  Inter,
  Ponnala,
  Audiowide,
  Poppins,
  Montserrat,
  Oswald,
  Allerta_Stencil,
  Ephesis,
} from "next/font/google";

import "./styles/main.scss";
import Nav from "@/components/navbar/navbar";
import Footer from "@/components/footer/Footer";

const ponnala = Ponnala({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ponnala",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-Inter",
  display: "swap",
});

// ✅ REQUIRED (ye missing tha)
const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-audiowide",
  display: "swap",
});

// Body font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

// Others (optional)
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const allertaStencil = Allerta_Stencil({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allerta",
  display: "swap",
});

const ephesis = Ephesis({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ephesis",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TECH PRIZM",
  description: "Tech Prizm is a leading web development company based in Noida, India, offering comprehensive digital solutions including corporate websites, e-commerce platforms, custom web applications, and progressive web apps (PWA) using modern technologies like React, Next.js, and Node.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[
        inter.variable,
        ponnala.variable,
        audiowide.variable, // ✅ MOST IMPORTANT
        poppins.variable,
        montserrat.variable,
        oswald.variable,
        allertaStencil.variable,
        ephesis.variable,
      ].join(" ")}
    >
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
