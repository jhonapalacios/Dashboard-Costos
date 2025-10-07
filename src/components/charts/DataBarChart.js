import { useMemo , useContext} from 'react';
import { DataContext } from "../../contexts/NewDataContext";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';

const DataBarChart = ({groupKey }) => {

  const {filteredData , formatCurrency  } = useContext(DataContext);
        

  // Lógica de cálculo y preparación de datos
  const chartData = useMemo(() => {
    if (!filteredData || filteredData.length === 0 || !groupKey) {
      return [];
    }

    const spendByGroup = filteredData.reduce((acc, item) => {
      const key = item[groupKey]; 
      const spendValue = parseFloat(item.spend);

      if (key && !isNaN(spendValue)) {
        acc[key] = (acc[key] || 0) + spendValue;
      }
      return acc;
    }, {});

    const sortedGroups = Object.entries(spendByGroup)
      .map(([name, totalSpend]) => ({ name, totalSpend }))
      .sort((a, b) => b.totalSpend - a.totalSpend);

    const top10 = sortedGroups.slice(0, 10);

    return top10;
  }, [filteredData, groupKey]); 


  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const value = payload[0].value;
      formatCurrency(value);

      return (
        <div style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
          <p className="label" style={{ fontWeight: 'bold' }}>{label}</p>
          <p className="intro" style={{ color: payload[0].color }}>Gasto: {formatCurrency(value)}</p>
        </div>
      );
    }
    return null;
  };

  const formatYAxis = (tickItem) => {
    if (tickItem >= 1000000) return (tickItem / 1000000).toFixed(1) + 'M';
    if (tickItem >= 1000) return (tickItem / 1000).toFixed(1) + 'K';
    return tickItem.toFixed(0);
  };
  
  if (chartData.length === 0) {
    return (
        <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px', textAlign: 'center' }}>
            <p>No hay datos suficientes o válidos para generar el gráfico Top 10 por {groupKey}.</p>
        </div>
    );
  }

  const title = groupKey.charAt(0).toUpperCase() + groupKey.slice(1);

  return (
    <div className='container-chart'>
      <h3 className='title-chart'>Ranking por {title}</h3>
      <ResponsiveContainer width="100%" height={400}>
          <BarChart 
              data={chartData}
              layout="horizontal"
          >
              <CartesianGrid strokeDasharray="3 3" />
              
              {/* Eje Y: Usa 'name' que es la clave dinámica */}
              <XAxis dataKey="name" type="category"/> 
              
              <YAxis 
                  type="number" 
                  tickFormatter={formatYAxis}
                  label={{ value: 'Gasto Total (USD)', position: 'left' }}
              />
              
              <Tooltip content={<CustomTooltip />} />
              
              <Legend />
              
              <Bar dataKey="totalSpend" fill="#0088FE" name="Gasto Total" />
          </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DataBarChart;