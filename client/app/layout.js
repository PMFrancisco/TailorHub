import { Inter } from "next/font/google";
import "../styles/globals.css";
import { UserProvider } from "./context/UserContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Restaurants List",
  description: "Discover, add and review restaurants on a map",
};

export default function RootLayout({ children }) {
  return (
    <UserProvider>
      <html lang="en">
        <body className={`${inter.variable} font-sans`}>{children}</body>
      </html>
    </UserProvider>
  );
}
