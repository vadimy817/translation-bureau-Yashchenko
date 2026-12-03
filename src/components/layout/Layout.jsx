// Головна рамка: розставляє шапку, ліве меню, хлібні крихти, контент і підвал. Також прокручує контент нагору при переході
import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Breadcrumbs from './Breadcrumbs';
import Footer from './Footer';
import { scrollContentToTop } from '../../utils/scroll';

function Layout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { pathname, search } = useLocation();

  // при переході на іншу сторінку повертаємось на початок контенту
  useEffect(() => {
    scrollContentToTop();
  }, [pathname, search]);

  return (
    <div className="app">
      <Header onToggleSidebar={() => setSidebarOpen((open) => !open)} />

      <div className="app__body">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="main">
          <Breadcrumbs />
          <div className="content" id="content">
            <div className="content__inner">
              <Outlet />
            </div>
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}

export default Layout;
