import { Inter } from "next/font/google";
import "./css/index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "null — Full-stack Developer",
  description: "Projects and experiments by null, a full-stack developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-black font-sans text-[#e8e9e3] antialiased">
        {children}
      </body>
    </html>
  );
}

