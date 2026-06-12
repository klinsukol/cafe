import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VibeCafe | Summer Vibes",
  description: "A bright summer typical cafe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-amber-50 text-slate-800 min-h-screen flex flex-col`}>
        <nav className="bg-sky-500 shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex w-full justify-between sm:justify-start">
                <div className="flex-shrink-0 flex items-center mr-8">
                  <Link href="/" className="text-white text-2xl font-extrabold tracking-wider flex items-center gap-2">
                    <span className="text-3xl">🏖️</span> VibeCafe
                  </Link>
                </div>
                <div className="flex space-x-1 sm:space-x-4 items-center">
                  <Link href="/" className="text-sky-50 hover:bg-sky-600 hover:text-white px-3 py-2 rounded-md text-sm sm:text-base font-bold transition-colors">
                    Home
                  </Link>
                  <Link href="/order" className="text-sky-50 hover:bg-sky-600 hover:text-white px-3 py-2 rounded-md text-sm sm:text-base font-bold transition-colors">
                    POS
                  </Link>
                  <Link href="/dashboard" className="text-sky-50 hover:bg-sky-600 hover:text-white px-3 py-2 rounded-md text-sm sm:text-base font-bold transition-colors">
                    Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main className="flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}
