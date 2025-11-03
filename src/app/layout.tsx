import { headers } from 'next/headers';
import './globals.css';
import ThemeToggle from './components/ThemeToggle';

export default async function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  const cookies = (await headers()).get('cookie') ?? '';
  const isDark = cookies.includes('theme=dark');

  return (
    <html lang="en" className={isDark ? 'dark' : ''} suppressHydrationWarning>
      <body className="bg-bg text-main min-h-screen transition-colors duration-300">
        <div className="fixed top-6 right-6 z-50">
          <ThemeToggle value={isDark} />
        </div>

        {children}
        {modal}
      </body>
    </html>
  );
}
