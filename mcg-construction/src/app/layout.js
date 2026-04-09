import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
});

export const metadata = {
  title: "MCG General Construction Service.",
  description: "Your #1 choice.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      > 
      
        <Header />
        {children}
        {/* <Footer /> */}
      </body>
    </html>
  );
}
