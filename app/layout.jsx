import "./globals.css";

export const metadata = {
  title: "Paul Cushing",
  description: "Portfolio and resume"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
