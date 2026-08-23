import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://jp-full-stack-developer.joaopsvargas934714.chatgpt.site"),
  title: "João P. Vargas — Full Stack Developer",
  description: "Código preciso, design que provoca. Experiências digitais criadas por JP.",
  openGraph: { title: "João P. Vargas — Full Stack Developer", description: "Código preciso, design que provoca." },
  twitter: { card: "summary", title: "João P. Vargas — Full Stack Developer", description: "Código preciso, design que provoca." },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
