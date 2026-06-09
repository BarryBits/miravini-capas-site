import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";

export const metadata: Metadata = {
  title: "Miravini Auto Capas | Capas Automotivas Sob Medida em Bauru",
  description: "Especialistas em capas automotivas em couro sintético, veludo e acessórios sob medida em Bauru-SP. Há mais de 15 anos protegendo seu veículo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}