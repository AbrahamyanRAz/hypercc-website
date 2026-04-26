import { Outlet } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';

export const MainLayout = () => (
  <div className="min-h-screen bg-brand">
    <Navbar />
    <main>
      <Outlet />
    </main>
    <Footer />
  </div>
);
