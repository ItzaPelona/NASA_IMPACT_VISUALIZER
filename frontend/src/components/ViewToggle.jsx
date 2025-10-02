// frontend/src/components/ViewToggle.jsx
import React, { useState, useEffect } from 'react';
import ImpactMap from './ImpactMap';
import ImpactGlobe from './ImpactGlobe';

const fetchImpactData = async () => {
  // replace with a fetch call to API.
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        latitude: 20,
        longitude: 258,
        impact_energy_mt: 0.5,
        danger_radius_km: 1,
        warning_radius_km: 10,
        safe_radius_km: 50,
      });
    }, 500);
  });
};

const ViewToggle = () => {
  const [view, setView] = useState('2d-map');
  const [impactData, setImpactData] = useState(null);

  useEffect(() => {
    const getImpactData = async () => {
      try {
        const data = await fetchImpactData();
        setImpactData(data);
      } catch (error) {
        console.error("Failed to fetch impact data:", error);
      }
    };
    getImpactData();
  }, []);

  if (!impactData) {
    return <div>Loading map data...</div>;
  }

  return (
    <div style={{ height: '80vh', width: '100%' }}>
      <div className="toggle-buttons">
        <button onClick={() => setView('2d-map')} disabled={view === '2d-map'}>
          2D Map View
        </button>
        <button onClick={() => setView('3d-model')} disabled={view === '3d-model'}>
          3D Globe View
        </button>
      </div>

      {view === '2d-map' ? (
        <ImpactMap impactData={impactData} />
      ) : (
        <ImpactGlobe impactData={impactData} />
      )}
    </div>
  );
};

export default ViewToggle;