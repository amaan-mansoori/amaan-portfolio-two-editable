import '../styles/globals.css';
export const metadata = {
  title: 'Amaan Mansoori — Editable Portfolio',
  description: 'Editable portfolio — Amaan Mansoori'
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
