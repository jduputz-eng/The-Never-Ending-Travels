
export const metadata = {
  title: "Never Ending Travels",
  description: "Event landing page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
