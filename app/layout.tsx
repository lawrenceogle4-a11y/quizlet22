import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@/src/App.css";


export const metadata: Metadata = {
  title: "Quizlet Refund",
  description: "Request Refund Portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
