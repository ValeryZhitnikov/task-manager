import { Outlet } from 'react-router-dom';
import { Header } from '@/widgets/header';

export function RootLayout() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        <Outlet />
      </main>
    </div>
  );
}
