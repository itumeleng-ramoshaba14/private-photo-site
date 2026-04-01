import "./globals.css";
import Navbar from "@/components/navbar";

export const metadata = {
  title: "Private Memories",
  description: "A private photo site for two people"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
