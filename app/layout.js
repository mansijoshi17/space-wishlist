import "./globals.css";

export const metadata = {
  title: "Starfield of Wishes ✨",
  description:
    "Draw your own star, whisper a wish into it, and send it drifting across a dreamy galaxy.",
};

export const viewport = {
  themeColor: "#0b0524",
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
