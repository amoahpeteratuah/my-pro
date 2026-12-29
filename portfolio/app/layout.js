import { Inter, Playfair_Display } from "next/font/google";
import ScrollProvider from "../components/ScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

const description =
  "Amoah Peter Atuah is an educator, instructional designer, and software developer in Accra, Ghana, studying ICT Education and Software Engineering at UEW.";
const title = "Amoah Peter Atuah | Educator, Designer & Developer";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "en_GH",
    title,
    description,
    siteName: "Amoah Peter Atuah",
    images: ["/image/amoah-cartoon.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/image/amoah-cartoon.png"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body>
        <ScrollProvider>{children}</ScrollProvider>
      </body>
    </html>
  );
}
