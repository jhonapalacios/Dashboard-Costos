import { useContext } from 'react';
import HeaderSidebar from './sidebar/HeaderSidebar';
import FiltersDashboard from './sidebar/FiltersDashboard';
import { DataContext } from "../contexts/NewDataContext";
import '../styles/components/sidebar/_Sidebar.scss';

const Sidebar = () => {
  const {location} = useContext(DataContext);
           
  return (
    <div className="sidebar">

      <HeaderSidebar/>
      {location.pathname === '/chat-ia' ? "": <FiltersDashboard/> }
       
    </div>
  );
};

export default Sidebar;