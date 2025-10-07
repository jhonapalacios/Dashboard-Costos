import { useState , useContext, useEffect } from 'react';
import { DataContext } from "../../contexts/NewDataContext";
import '../../styles/components/sidebar/_FiltersDashboard.scss';

const FiltersDashboard = () => {
  const {
        loading,
        processedData,
        minDateIso,
        maxDateIso,
        startDate, setStartDate,
        endDate, setEndDate,
        selectedVertical, setSelectedVertical,
        uniqueVertical,
        selectedArea, setSelectedArea,
        uniqueArea,
        selectedProject, setSelectedProject,
        uniqueProject,
        selectedService, setSelectedService,
        uniqueService,} = useContext(DataContext);

  return (
    <div className="filters">
        <h3 className='title-filters'>Filtros de tablero</h3>
        <div className='content-filters'>
            <div className='content-filter'>
              <label htmlFor="data-filter">Control de fechas</label>
              <div className='content-field inputs-date'>
                <div className='input-date'>
                  <span>Desde:</span>
                  <input
                      id="data-filter"
                      type="date"
                      value={startDate}
                      min={minDateIso} 
                      max={endDate || maxDateIso}
                      onChange={(e) => setStartDate(e.target.value)}
                      disabled={loading || processedData.length === 0}
                  />
                </div>
                <div className='input-date'>
                  <span>Hasta:</span>
                  <input
                      id="data-filter"
                      type="date"
                      value={endDate}
                      min={startDate || minDateIso} 
                      max={maxDateIso}
                      onChange={(e) => setEndDate(e.target.value)}
                      disabled={loading || processedData.length === 0}
                  />
                </div>
                  
              </div>
            </div>
            
            <div className='content-filter'>
              <label htmlFor="vertical-filter">Unidad de negocio</label>
              <div className='content-field select'>
                <select 
                  id="vertical-filter"
                  value={selectedVertical}
                  onChange={(e) => setSelectedVertical(e.target.value)}
                  disabled={loading || processedData.length === 0}
                >
                  <option value="all">Unidades de negocio ({uniqueVertical.length})</option>
                  {uniqueVertical.map(vertical => (
                      <option key={vertical} value={vertical}>
                          {vertical}
                      </option>
                  ))}
                </select>
              </div>
            </div>

            <div className='content-filter'>
            <label htmlFor="area-filter">Área de negocio</label>
              <div className='content-field select'>
                <select 
                  id="area-filter"
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  disabled={loading || processedData.length === 0}
                >
                  <option value="all">Áreas de negocio ({uniqueArea.length})</option>
                  {uniqueArea.map(area => (
                      <option key={area} value={area}>
                          {area}
                      </option>
                  ))}
                </select>
              </div>
            </div>

            <div className='content-filter'>
              <label htmlFor="project-filter">Proyecto</label>
              <div className='content-field select'>
                <select 
                  id="project-filter"
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  disabled={loading || processedData.length === 0}
                >
                  <option value="all">Proyectos ({uniqueProject.length})</option>
                  {uniqueProject.map(iniciative => (
                      <option key={iniciative} value={iniciative}>
                          {iniciative}
                      </option>
                  ))}
                </select>
              </div>
            </div>

            <div className='content-filter'>
              <label htmlFor="service-filter">Servicio cloud</label>
              <div className='content-field select'>
                <select 
                  id="service-filter"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  disabled={loading || processedData.length === 0}
                >
                  <option value="all">Todos los Servicios ({uniqueService.length})</option>
                  {uniqueService.map(service => (
                      <option key={service} value={service}>
                          {service}
                      </option>
                  ))}
                </select>
              </div>
            </div>

        </div>
    </div>
  );
};

export default FiltersDashboard;