import {Outlet } from 'react-router-dom';
import Sidebar from '../sidebar';
import '../../styles/components/_MainLayout.scss';

const MainLayout = () => {
  return (
    <div className="main-layout">
      <aside className="sidebar-container">
        <Sidebar />
      </aside>
      <main className="content-container">
        <Outlet /> 
      </main>
    </div>
  );
};

export default MainLayout;