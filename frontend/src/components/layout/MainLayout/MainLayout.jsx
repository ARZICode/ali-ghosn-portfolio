import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import './MainLayout.css';

export default function MainLayout({ children, profile = null, onOpenAdmin }) {
  return (
    <div className="main-layout">
      <Navbar onOpenAdmin={onOpenAdmin} />
      <main className="main-layout-content">{children}</main>
      <Footer profile={profile} />
    </div>
  );
}