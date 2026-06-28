import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { SidebarWrapper } from "@/components/SidebarWrapper";

export const metadata: Metadata = {
  title: "Kalshi Live — Real-Time Markets",
  description: "Browse Kalshi markets with live trade streaming and chat.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📊</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full overflow-hidden">
        <Providers>
          <div className="h-full flex flex-col">
            <Header />
            <div className="flex-1 flex overflow-hidden">
              <SidebarWrapper>{children}</SidebarWrapper>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
