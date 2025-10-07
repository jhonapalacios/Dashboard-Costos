import { useState, useEffect, useMemo, createContext } from 'react';
import { useLocation } from 'react-router-dom';

const API_URL_HIS = 'https://leer-tabla-historico-511043557817.us-central1.run.app';
const API_URL_PRO = 'https://leer-tabla-proyeciones-511043557817.us-central1.run.app';

export const DataContext = createContext([]);

export const DataProvider = ({ children }) => {

    // estados  globales
    const location = useLocation();

    const [rawData, setRawData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [filteredData, setFilteredData] = useState([]);
    const [selectedService, setSelectedService] = useState('all');
    const [uniqueService, setUniqueService] = useState([]);
    const [selectedVertical, setSelectedVertical] = useState('all');
    const [uniqueVertical, setUniqueVertical] = useState([]);
    const [selectedArea, setSelectedArea] = useState('all');
    const [uniqueArea, setUniqueArea] = useState([]);
    const [selectedProject, setSelectedProject] = useState('all');
    const [uniqueProject, setUniqueProject] = useState([]);
    const [totalSpend, setTotalSpend] = useState(0);

    // Estructura de datos
    const fieldMappers = {
        historico: {
            date: 'date',
            vertical: 'vertical',
            area: 'area',
            initiative: 'initiative',
            service: 'service',
            spend: 'spend'
        },
        proyeccion: {
            date: 'date', 
            vertical: 'vertical',
            area: 'area',
            initiative: 'initiative',
            service: 'service', 
            spend: 'proyected_spend', 
            min_spend: 'min_spend', 
            max_spend: 'max_spend' 
        }
    };

    // format de dates
    const dateToIso = (dateString) => {
        if (!dateString || typeof dateString !== 'string') return null;
        const ddmmyyyyMatch = dateString.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
        if (ddmmyyyyMatch) {
            const [, day, month, year] = ddmmyyyyMatch;
            return `${year}-${month}-${day}`;
        }
        const dateObject = new Date(dateString);
        if (isNaN(dateObject.getTime())) return null;
        const year = dateObject.getFullYear();
        const month = String(dateObject.getMonth() + 1).padStart(2, '0');
        const day = String(dateObject.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    
    // Procesamiento de datos
    const preprocessData = (data, isProjection) => {
        const rawCount = Array.isArray(data) ? data.length : 0;
        if (rawCount === 0) {
            return { processedData: [], minDateIso: '', maxDateIso: '', rawCount: 0, processedCount: 0 };
        }
        const mapper = isProjection ? fieldMappers.proyeccion : fieldMappers.historico;

        let minTimestamp = Infinity;
        let maxTimestamp = -Infinity;

        const processedData = data
            .map(item => {
                if (!item) return null;
                const normalizedItem = {
                    date: item[mapper.date],
                    vertical: item[mapper.vertical],
                    area: item[mapper.area],
                    initiative: item[mapper.initiative],
                    service: item[mapper.service],
                    spend: item[mapper.spend],
                    min_spend: item[mapper.min_spend],
                    max_spend: item[mapper.max_spend]
                };

                const dateIso = dateToIso(normalizedItem.date);
                if (!dateIso || !normalizedItem.vertical || !normalizedItem.area || !normalizedItem.initiative || !normalizedItem.service || normalizedItem.spend === undefined) return null;

                const timestamp = new Date(dateIso + 'T00:00:00').getTime();
                if (timestamp < minTimestamp) minTimestamp = timestamp;
                if (timestamp > maxTimestamp) maxTimestamp = timestamp;

                return { ...normalizedItem, dateIso, timestamp };
            })
            .filter(item => item !== null);

        const minDateIso = minTimestamp === Infinity ? '' : new Date(minTimestamp).toISOString().split('T')[0];
        const maxDateIso = maxTimestamp === -Infinity ? '' : new Date(maxTimestamp).toISOString().split('T')[0];
        
        return {
            processedData,
            minDateIso,
            maxDateIso,
            rawCount,
            processedCount: processedData.length
        };
    };

    // Carga de datos
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            
            const isProjection = location.pathname === '/proyecciones';
            const apiUrl = isProjection ? API_URL_PRO : API_URL_HIS;
            
            try {
                const response = await fetch(apiUrl);
                if (!response.ok) {
                    throw new Error(`Error ${response.status}: No se pudo cargar la API desde ${apiUrl}`);
                }
                let data = await response.json();
                
                if (!Array.isArray(data)) {
                    data = Object.values(data).find(Array.isArray) || [];
                }

                setRawData(data); 
            } catch (err) {
                console.error("Error fetching data:", err);
                setError(err.message);
                setRawData([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [location.pathname]);

    // Procesamiento de datos memorizado
    const {
        processedData,
        minDateIso,
        maxDateIso,
        rawCount,
        processedCount
    } = useMemo(() => {
        const isProjection = location.pathname === '/proyecciones';
        return preprocessData(rawData, isProjection);
    }, [rawData, location.pathname]);

    // Seteo de fechas iniciales
    useEffect(() => {
        if (minDateIso && maxDateIso) {
            setStartDate(minDateIso);
            setEndDate(maxDateIso);
        }
    }, [minDateIso, maxDateIso]);
    
    // Lógica principal de filtros
    useEffect(() => {
        if (!processedData || processedData.length === 0 || !startDate || !endDate) {
             setFilteredData([]);
             return;
        }

        const startTimestamp = new Date(startDate + 'T00:00:00').getTime();
        const endTimestamp = new Date(endDate + 'T00:00:00').getTime();

        const temporalFiltered = processedData.filter(item => {
            return item.timestamp >= startTimestamp && item.timestamp <= endTimestamp;
        });
        
        const allVerticals = Array.from(new Set(temporalFiltered.map(item => item.vertical))).sort();
        const allAreas = Array.from(new Set(temporalFiltered.map(item => item.area))).sort();
        const allProjects = Array.from(new Set(temporalFiltered.map(item => item.initiative))).sort();
        const allServices = Array.from(new Set(temporalFiltered.map(item => item.service))).sort();
        
        if (selectedVertical !== 'all' && !allVerticals.includes(selectedVertical)) setSelectedVertical('all');
        if (selectedArea !== 'all' && !allAreas.includes(selectedArea)) setSelectedArea('all');
        if (selectedProject !== 'all' && !allProjects.includes(selectedProject)) setSelectedProject('all');
        if (selectedService !== 'all' && !allServices.includes(selectedService)) setSelectedService('all');


        let currentFiltered = temporalFiltered;
        if (selectedVertical !== 'all') currentFiltered = currentFiltered.filter(item => item.vertical === selectedVertical);
        if (selectedArea !== 'all') currentFiltered = currentFiltered.filter(item => item.area === selectedArea);
        if (selectedProject !== 'all') currentFiltered = currentFiltered.filter(item => item.initiative === selectedProject);
        if (selectedService !== 'all') currentFiltered = currentFiltered.filter(item => item.service === selectedService);
        
        setUniqueVertical(Array.from(new Set(currentFiltered.map(item => item.vertical))).sort());
        setUniqueArea(Array.from(new Set(currentFiltered.map(item => item.area))).sort());
        setUniqueProject(Array.from(new Set(currentFiltered.map(item => item.initiative))).sort());
        setUniqueService(Array.from(new Set(currentFiltered.map(item => item.service))).sort());

        setFilteredData(currentFiltered);

    }, [startDate, endDate, selectedVertical, selectedArea, selectedProject, selectedService, processedData]);


    const parseSpend = (spend) => {
        if (typeof spend === 'number') return spend;
        if (typeof spend === 'string') {
            const cleanedString = spend.replace(/[^0-9.-]+/g, "");
            return parseFloat(cleanedString);
        }
        return 0;
    };
    
    // Suma de spend total
    useEffect(() => {
        if (!filteredData || filteredData.length === 0) {
            setTotalSpend(0);
            return;
        }
        const sum = filteredData.reduce((accumulator, item) => {
            const spendValue = parseSpend(item.spend);
            return accumulator + (isNaN(spendValue) ? 0 : spendValue);
        }, 0);
        setTotalSpend(sum);
    }, [filteredData]);

    //funcion de moneda
    const formatCurrency = (number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(number);
    };

    const contextValue = {
        location,
        loading,
        error,
        processedData,
        minDateIso,
        maxDateIso,
        rawCount,
        processedCount,
        startDate, setStartDate,
        endDate, setEndDate,
        filteredData,
        selectedVertical, setSelectedVertical,
        uniqueVertical,
        selectedArea, setSelectedArea,
        uniqueArea,
        selectedProject, setSelectedProject,
        uniqueProject,
        selectedService, setSelectedService,
        uniqueService,
        totalSpend,
        formatCurrency
    };

    return (
        <DataContext.Provider value={contextValue}>
            {children}
        </DataContext.Provider>
    );
};