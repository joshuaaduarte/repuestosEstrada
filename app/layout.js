import "./globals.css";

export const metadata = {
  title: "Repuestos Estrada",
  description: "Los mejores en repuestos para cabezales de todo tipo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
