import "./globals.css";

export const metadata = {
  title: "Wishing Sky ✨",
  description:
    "Make a wish upon a cute pixel star and watch it drift across a dreamy sky.",
};

export const viewport = {
  // we control light/night ourselves — declaring this stops mobile browsers
  // (Samsung Internet, Chrome Auto Dark) from algorithmically darkening the page
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e4" },
    { media: "(prefers-color-scheme: dark)", color: "#140d28" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
