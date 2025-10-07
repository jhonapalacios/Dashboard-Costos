import HeaderDashboard from '../components/HeaderDashboard';
import DataBarChart from '../components/charts/DataBarChart';
import DataLineChart from '../components/charts/DataLineChart';
import "../styles/components/pages/_Dashboard.scss"

const Historico = () => {

  return (
    <div>
      <HeaderDashboard />
      <div className='container-dashboard historico'>
        <h2 className="title-section">Ranking de gastos</h2>
        <div className="content-charts">
          <div className="content-chart">
            <DataBarChart groupKey="vertical" />
          </div>
          <div className="content-chart">
            <DataBarChart groupKey="area" />
          </div>
        </div>
        <div className="content-charts">
          <div className="content-chart">
            <DataBarChart groupKey="initiative" />
          </div>
          <div className="content-chart">
            <DataBarChart groupKey="service" />
          </div>
        </div>
        <h2 className="title-section">Trayectoria en el tiempo de gastos</h2>
        <div className="content-charts">
          <div className="content-chart">
            <DataLineChart groupKey="vertical"/>
          </div>
          <div className="content-chart">
            <DataLineChart groupKey="area"/>
          </div>
        </div>
        <div className="content-charts">
          <div className="content-chart">
            <DataLineChart groupKey="initiative"/>
          </div>
          <div className="content-chart">
            <DataLineChart groupKey="service"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Historico;