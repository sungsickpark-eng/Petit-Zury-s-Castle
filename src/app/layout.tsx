import type { Metadata } from "next";
import { Jua, Gaegu } from "next/font/google";
import "./globals.css";
import StarBackground from "@/components/StarBackground";
import Navbar from "@/components/Navbar";
import MeowButton from "@/components/MeowButton";
import Footer from "@/components/Footer";

const jua = Jua({
  variable: "--font-jua",
  subsets: ["latin"],
  weight: "400",
});

const gaegu = Gaegu({
  variable: "--font-gaegu",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "쁘띠주리의 멋진 홈페이지 성 🏰",
  description: "마인크래프트, 공룡, 고양이를 사랑하는 쁘띠주리의 홈페이지!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${jua.variable} ${gaegu.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StarBackground />
        <Navbar />
        {children}
        <Footer />
        <MeowButton />
      </body>
    </html>
  );
}
