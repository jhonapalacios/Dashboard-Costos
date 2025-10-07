import { useMemo , useContext} from 'react';
import { DataContext } from "../../contexts/NewDataContext";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';

// Colores base para las líneas 
const COLORS = [
  '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#d0ed57',
  '#A35D6A', '#60A3D9', '#07004D', '#C86B85'
];

// Nombres de los meses para el eje X
const MONTH_NAMES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'
];

const DataLineChart = ({groupKey }) => {

  const {filteredData , formatCurrency  } = useContext(DataContext);

  const { chartData, uniqueGroups } = useMemo(() => {
    if (!filteredData || filteredData.length === 0 || !groupKey) {
      return { chartData: [], uniqueGroups: [] };
    }

    const monthlySpend = {};
    const groupsSet = new Set();

    filteredData.forEach(item => {
      const dateIso = item.dateIso; 
      const spendValue = parseFloat(item.spend);
      const groupName = item[groupKey]; 

      if (!dateIso || isNaN(spendValue) || !groupName) return;

      const yearMonth = dateIso.substring(0, 7); 
      groupsSet.add(groupName);
      
      if (!monthlySpend[yearMonth]) {
        monthlySpend[yearMonth] = { yearMonth, sortKey: yearMonth };
      }
      
      monthlySpend[yearMonth][groupName] = (monthlySpend[yearMonth][groupName] || 0) + spendValue;
    });

    const finalGroups = Array.from(groupsSet).sort();
    
    const chartDataArray = Object.values(monthlySpend)
      .sort((a, b) => a.sortKey.localeCompare(b.sortKey)) 
      .map(item => {
          const [year, month] = item.yearMonth.split('-');
          const monthIndex = parseInt(month) - 1;
          const label = `${MONTH_NAMES[monthIndex]} '${year.substring(2)}`; 

          const dataPoint = { dateLabel: label };
          finalGroups.forEach(groupName => {
              dataPoint[groupName] = item[groupName] || 0; 
          });
          
          return dataPoint;
      });

    return { chartData: chartDataArray, uniqueGroups: finalGroups };
  }, [filteredData, groupKey]); 


  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      
      const sortedPayload = [...payload].sort((a, b) => b.value - a.value);

      return (
        <div style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc' }}>
          <p className="label" style={{ fontWeight: 'bold' }}>{label}</p>
          {sortedPayload.map((entry, index) => (
            <p key={`item-${index}`} style={{ color: entry.color, margin: '2px 0' }}>
              {entry.name}: {' '}
              {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };
  
  if (chartData.length === 0) {
    return (
        <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px', textAlign: 'center' }}>
            <p>No hay datos suficientes o válidos para generar el gráfico de línea de tiempo por {groupKey}.</p>
        </div>
    );
  }

  const title = groupKey.charAt(0).toUpperCase() + groupKey.slice(1);

  return (
        <div className='container-chart'>
          <h3 className='title-chart'>Comportamiento de gastos en el tiempo por {title} </h3>
          <ResponsiveContainer width="100%" height={400}>
              <LineChart 
                  data={chartData}
              >
                  <CartesianGrid strokeDasharray="3 3" />
                  
                  <XAxis dataKey="dateLabel" />
                  
                  <YAxis 
                      tickFormatter={(value) => 
                          new Intl.NumberFormat('en-EN', { notation: 'compact', compactDisplay: 'short' }).format(value)
                      } 
                  />
                  
                  <Tooltip content={<CustomTooltip />} />
                  
                  <Legend />
                  
                  {uniqueGroups.map((groupName, index) => (
                      <Line 
                          key={groupName}
                          type="monotone"
                          dataKey={groupName}
                          stroke={COLORS[index % COLORS.length]}
                          dot={false} 
                          strokeWidth={2}
                      />
                  ))}
              </LineChart>
          </ResponsiveContainer>
        </div>
  );
};

export default DataLineChart;