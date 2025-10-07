import HeaderDashboard from '../components/HeaderDashboard';
import DataLineChart from '../components/charts/DataLineChart';
import HeatmapChart from '../components/charts/DataHeatmap';
import "../styles/components/pages/_Dashboard.scss"

const Proyecciones = () => {

 
  return (
    <div>
      <HeaderDashboard />
      <div className='container-dashboard proyecciones'>
        <h2 className="title-section">Proyección en el tiempo</h2>
        <div className="content-charts">
          <div className="content-chart">
            <DataLineChart groupKey="vertical"/>
          </div>
          <div className="content-chart">
            <HeatmapChart groupKey="vertical" />
          </div>
        </div>

        <div className="content-charts">
          <div className="content-chart">
            <DataLineChart groupKey="area"/>
          </div>
          <div className="content-chart">
            <HeatmapChart groupKey="area" />
          </div>
        </div>

        <div className="content-charts">
          <div className="content-chart">
            <DataLineChart groupKey="service"/>
          </div>
          <div className="content-chart">
            <HeatmapChart groupKey="service" />
          </div>
        </div>

        <div className="content-charts">
          <div className="content-chart">
            <DataLineChart groupKey="initiative"/>
          </div>
          <div className="content-chart">
            <HeatmapChart groupKey="initiative" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Proyecciones;