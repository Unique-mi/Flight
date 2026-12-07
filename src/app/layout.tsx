import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Appshell from "@/components/layout/Appshell";

export const metadata: Metadata = {
  title: "Flight",
  description: "Flight administration dashboard",
};
interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Appshell>
          {children}
        </Appshell>
      </body>
    </html>
  );
}
