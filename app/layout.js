import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://ismaelkaleeba.com"),
  title: {
    default: "Ismael Kaleeba | Entrepreneur & Ecosystem Builder",
    template: "%s | Ismael Kaleeba",
  },
  description:
    "The digital home of African entrepreneur and ecosystem builder Ismael Kaleeba.",
  openGraph: {
    title: "Ismael Kaleeba",
    description: "Creating opportunities. Building ecosystems.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
