import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa",
  description:
    "Envía tu carta al Polo Norte y recibe una postal navideña de Santa Claus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className="dark h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#fdf8f0] text-[#2b1d16] dark:bg-[#09111e] dark:text-[#f8f4ec] transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
