import type { Metadata } from "next";
import "./globals.css";

import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Sheba Smart Home",
  description: "Premium Smart Infrastructure • Secure • Automated • Intelligent",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-white antialiased`}>
  {children}
</body>
    </html>
  );
}