import { poppins, montserrat, playfair } from "@/app/fonts/fonts";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";


export const metadata = {
  title: "NestMate",
  description: "Co-living and roommate management platform",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`
        ${poppins.variable}
        ${montserrat.variable}
        ${playfair.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}