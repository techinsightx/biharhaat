import type { Metadata, Viewport } from "next";
import "./globals.css";
import { display, body } from "../lib/fonts";
import { AuthProvider } from "../lib/auth";
import { CartProvider } from "../lib/cart";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Biharhaat | Bihar ka apna bazaar",
  description:
    "Bihar ke kisan aur karigaron se seedha khareedein: makhana, sattu, Madhubani art, Bhagalpuri silk aur shahi litchi.",
  openGraph: {
    title: "Biharhaat | Bihar ka apna bazaar",
    description: "Bihar ki mitti ka saaman, seedha aapke ghar tak.",
    locale: "hi_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0e0e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={`${display.variable} ${body.variable}`}>
      <body>
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}