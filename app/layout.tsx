import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import Provider from "@/components/Hoc/Provider";
import ResponsiveNavbar from "@/components/Home/Navbar/ResponsiveNavbar";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

const font=Rubik ({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"]
})


export const metadata: Metadata = {
  title: "Veltris",
  description: "Where Strategy meets creativity. we help brand find their direction and reach their peak",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html  lang="en" suppressHydrationWarning>
      <body className={`${font.className} antialiased`}>
        <Provider>
        <ResponsiveNavbar />
        {children}
        <Footer />
        <ScrollToTop />
        </Provider>
        </body>
    </html>
  );
}
