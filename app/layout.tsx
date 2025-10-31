import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '3D Taj Mahal Explorer',
  description: 'Interactive 3D interpretation of the Taj Mahal rendered in Three.js'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
