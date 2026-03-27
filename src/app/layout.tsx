import type { Metadata } from "next";
import "@/styles/global.scss"

export const metadata: Metadata = {
  title: "Sentimento do Dia",
  description: "analisador de sentimentos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
