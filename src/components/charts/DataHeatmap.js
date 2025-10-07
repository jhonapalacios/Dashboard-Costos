import { useMemo , useContext} from 'react';
import { DataContext } from "../../contexts/NewDataContext";

const HeatmapChart = ({ groupKey }) => {

  const {filteredData , formatCurrency  } = useContext(DataContext);

  const tableData = useMemo(() => {
    if (!filteredData || filteredData.length === 0 || !groupKey) {
      return [];
    }

    const allMonthsSet = new Set();
    
    const spendByGroup = filteredData.reduce((acc, item) => {
      const key = item[groupKey]; 
      const spendValue = parseFloat(item.spend);
      const yearMonth = item.dateIso ? item.dateIso.substring(0, 7) : null;

      if (key && !isNaN(spendValue) && yearMonth) {
        
        allMonthsSet.add(yearMonth);

        if (!acc[key]) {
          acc[key] = {
            totalSpend: 0,
            max_spend: -Infinity
          };
        }
        
        acc[key].totalSpend += spendValue;
        
        acc[key].max_spend = Math.max(acc[key].max_spend, spendValue);
      }
      return acc;
    }, {});

    const totalUniqueMonths = allMonthsSet.size;

    let maxAverageSpend = 0;
    
    const processedData = Object.entries(spendByGroup)
      .map(([name, metrics]) => {
        
        const averageSpend = totalUniqueMonths > 0 ? metrics.totalSpend / totalUniqueMonths : 0;
        
        maxAverageSpend = Math.max(maxAverageSpend, averageSpend); 

        return { 
          name, 
          averageSpend, 
          max_spend: metrics.max_spend,
        };
      })
      .sort((a, b) => b.averageSpend - a.averageSpend); 

    const finalData = processedData.map(item => {
        const normalizedSpend = item.averageSpend / maxAverageSpend;
        
        const darknessLevel = 100 - (normalizedSpend * 60);

        return {
            ...item,
            color: `hsl(210, 70%, ${darknessLevel}%)`,
            textColor: normalizedSpend > 0.6 ? 'white' : 'black'
        };
    });

    return finalData;

  }, [filteredData, groupKey]);

  const title = groupKey.charAt(0).toUpperCase() + groupKey.slice(1);

  if (tableData.length === 0) {
    return (
        <div style={{ marginTop: '20px', padding: '10px', border: '1px solid #ccc', borderRadius: '5px', textAlign: 'center' }}>
            <p>No hay datos suficientes o válidos para generar la tabla de calor por {title}.</p>
        </div>
    );
  }

  return (
    <div className='container-chart table'>
      <h3 className='title-chart center'>Heatmap: Promedio Mensual de gasto presupuestado por {title}</h3>
      <p className='text-chart'>
        El tono más oscuro indica el **Promedio Mensual de Gasto** más alto.
      </p>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f4f4f4' }}>
            <th style={styles.th}>{title}</th>
            {/* Única columna con color de calor */}
            <th style={{...styles.th, backgroundColor: '#c0dff4'}}>Promedio Mensual de Gasto</th> 
            <th style={styles.th}>Gasto Máximo Individual</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, index) => (
            <tr key={index} style={styles.tr}>
              <td style={{ ...styles.td, fontWeight: 'bold' }}>{row.name}</td>
              
              {/* Celda de Calor: Aplicado al Promedio Mensual */}
              <td style={{ ...styles.td, backgroundColor: row.color, color: row.textColor, fontWeight: 'bold' }}>
                {formatCurrency(row.averageSpend)}
              </td>

              <td style={styles.td}>{formatCurrency(row.max_spend)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
    th: {
        border: '1px solid #ddd',
        padding: '12px 8px',
        textAlign: 'center',
        backgroundColor: '#e0e0e0',
    },
    td: {
        border: '1px solid #ddd',
        padding: '8px',
        textAlign: 'center',
    },
    tr: {
        ':hover': {
            backgroundColor: '#f9f9f9',
        }
    }
};

export default HeatmapChart;