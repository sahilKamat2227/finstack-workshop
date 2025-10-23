import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from '@/components/Navigation';
import { LoanProvider } from '@/context/LoanContext';
import { InvestmentProvider } from '@/context/InvestmentContext';

const inter = Inter({ subsets: ['latin'] });

// BUG: Missing language attribute (WCAG 3.1.1)
export const metadata: Metadata = {
  title: 'FinStack Workshop - BFSI Demo',
  description: 'A demo banking application with intentional bugs for BrowserStack workshop',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={inter.className}>
        <LoanProvider>
          <InvestmentProvider>
            <Navigation />
            <main className="min-h-screen bg-gray-50">
              {children}
            </main>
            <footer className="bg-gray-800 text-white py-4 text-center">
              <p>Test this with BrowserStack! | FinStack Workshop Demo</p>
            </footer>
          </InvestmentProvider>
        </LoanProvider>
      </body>
    </html>
  );
}
