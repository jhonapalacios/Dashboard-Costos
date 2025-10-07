import { useContext } from 'react';
import { DataContext } from "../contexts/NewDataContext";
import "../styles/components/pages/_Headerdashboard.scss"

const HeaderDashboard = () => {
  const {
        location,
        startDate,
        endDate,
        totalSpend,
        formatCurrency } = useContext(DataContext);
        
  
  return (
    <div className="header-page">
        <div className='info-page'>
            {location.pathname === '/proyecciones' ? <h1>Proyección de costos de infraestructura Cloud</h1>:<h1>Histórico de gastos de infraestructura Cloud</h1> }
            <p>Esta información se encuentra filtrada desde <strong>{startDate}</strong> hasta <strong>{endDate}</strong></p>
        </div>
        <div className='card-info'>
            <div className='card'>
                {location.pathname === '/proyecciones' ? <p className='title-card'>Total gasto proyectado</p>:<p className='title-card'>Gasto total</p> }
                <p className='value-card'> {formatCurrency(totalSpend)} </p>
            </div>
        </div>
    </div>
  );
};

export default HeaderDashboard;