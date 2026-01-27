import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://resume.paulcushing.dev"),
  title: "Paul Cushing - Software Engineer - Portfolio & Resume",
  description: "Paul Cushing's Portfolio and resume",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" }
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180"
      }
    ]
  },
  openGraph: {
    title: "Paul Cushing - Software Engineer - Portfolio & Resume",
    description: "Paul Cushing's Portfolio and resume",
    type: "website",
    images: [
      {
        url: "/IMG_8122_sm_sq.jpeg",
        alt: "Paul Cushing headshot"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Paul Cushing - Software Engineer - Portfolio & Resume",
    description: "Paul Cushing's Portfolio and resume",
    images: ["/IMG_8122_sm_sq.jpeg"]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
