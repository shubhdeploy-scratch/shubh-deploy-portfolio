import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ViewProvider } from "@/context/ViewContext"; // Import the provider
import SmoothScroll from "@/components/SmoothScrolling";
import ThemeWrapper from "@/components/ThemeWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShubhDeploy | Web Development Agency",
  description: "We build scalable web applications for businesses and developers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrap the children in the ViewProvider */}
        <ViewProvider>
          <ThemeWrapper>
            <SmoothScroll>
              {children}
            </SmoothScroll>
          </ThemeWrapper>
        </ViewProvider>
      </body>
    </html>
  );
}