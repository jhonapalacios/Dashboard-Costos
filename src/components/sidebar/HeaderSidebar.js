import { NavLink } from 'react-router-dom';
import Logo from'../../images/meli.svg'

const HeaderSidebar = () => {
  return (
    <div className="content-header">
      <div className="header-info">
        <img className='brand-spa' src={Logo}></img>
        <h1 className='title-spa'>Monitoreo de costos de infraestructura MELI</h1>
      </div>
      <ul className="navigation-menu">
        <li>
          <NavLink to="/">Historico de gastos</NavLink>
        </li>
        <li>
          <NavLink to="/proyecciones">Proyección de gastos</NavLink>
        </li>
        <li>
          <NavLink to="/chat-ia">Habla con los datos</NavLink>
        </li>
      </ul>

    </div>
  );
};

export default HeaderSidebar;