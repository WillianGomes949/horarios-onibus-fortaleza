import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Consulta Horários Ônibus Fortaleza",
  description: "Aplicativo para consulta de horários de ônibus em Fortaleza",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Horários Ônibus",
  },
};

export const viewport = {
  themeColor: "#FBE6D1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-152x152.png" />
        <meta
          name="msapplication-TileImage"
          content="/icons/icon-144x144.png"
        />
        <link rel="manifest" href="/manifest.json" />
        <meta name="msapplication-TileColor" content="#F15A22" />
      </head>
      <body
        className={`${poppins.variable} font-sans antialiased bg-bg-page text-text-main tracking-wide`}
      >
        {children}
      </body>
    </html>
  );
}