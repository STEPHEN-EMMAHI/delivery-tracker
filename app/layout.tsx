import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Track",
  description: "The track app keeps track of your current ordered item",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
