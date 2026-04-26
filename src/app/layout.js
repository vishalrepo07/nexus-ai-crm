import { Inter, Noto_Serif, Public_Sans } from 'next/font/google';
import './globals.css';
import Sidebar from '../components/Sidebar';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const notoSerif = Noto_Serif({ subsets: ['latin'], variable: '--font-headline', weight: ['400', '700'] });
const publicSans = Public_Sans({ subsets: ['latin'], variable: '--font-label' });

export const metadata = {
  title: 'Alexandria CRM',
  description: 'High-End Editorial CRM',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined" rel="stylesheet" />
      </head>
      <body className={`${inter.variable} ${notoSerif.variable} ${publicSans.variable}`}>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
