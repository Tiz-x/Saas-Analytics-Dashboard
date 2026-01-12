import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import './layout.css';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="layout">
      <Sidebar />
      <main className="layout__content">
        {children}
      </main>
    </div>
  );
};

export default Layout;