export const metadata = {
  title: "?????? - ??? ???",
  description: "???? ???? ????? ???? 3500 ?? ???????? ????? ?? ???????",
  metadataBase: new URL("https://agentic-2ad16143.vercel.app"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
