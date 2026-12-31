import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "HUJARMI LAB — Technology & Innovation", template: "%s | HUJARMI LAB" },
  description: "An independent technology platform exploring software engineering, artificial intelligence, cloud infrastructure, and digital innovation.",
  applicationName: "HUJARMI LAB",
  openGraph: { type: "website", title: "HUJARMI LAB — Technology & Innovation", description: "Explore. Experiment. Engineer. An independent technology and innovation lab.", siteName: "HUJARMI LAB" },
  icons: { icon: `${process.env.NODE_ENV === "production" ? "/HujarmiLab" : ""}/favicon.svg` }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}