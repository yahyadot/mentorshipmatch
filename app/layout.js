import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MentorshipMatch",
  description: "Connecting students with professionals.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <footer className="mt-auto p-8 text-sm">
          Chapter: 2 | Team: Yahya Hasan and Lynwood Brown | Theme: TBD | School: Liberty High School | Frisco, Texas | 2026
        </footer>
      </body>
    </html>
  );
}
