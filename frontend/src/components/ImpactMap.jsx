import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css'; // Import Leaflet CSS
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Mock API call to simulate fetching data from your Flask backend
const fetchImpactData = async () => {
  // replace with a fetch call to API.

  return new Promise(resolve => {
    setTimeout(() => {
        //to mexico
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

const ImpactMap = () => {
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

  const { latitude, longitude, danger_radius_km, warning_radius_km, safe_radius_km } = impactData;
  const position = [latitude, longitude];

  const circleOptions = {
    danger: { color: 'red', fillColor: '#f03', fillOpacity: 0.5 },
    warning: { color: 'orange', fillColor: '#ff7800', fillOpacity: 0.5 },
    safe: { color: 'yellow', fillColor: '#ffcc00', fillOpacity: 0.5 },
  };

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <MapContainer 
        center={position} 
        zoom={5} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          
        />
        
        {/* Impact Point Marker */}
        <Marker position={position} />

        {/* Danger Zone Circle */}
        <Circle center={position} pathOptions={circleOptions.danger} radius={danger_radius_km * 1000} />

        {/* Warning Zone Circle */}
        <Circle center={position} pathOptions={circleOptions.warning} radius={warning_radius_km * 1000} />

        {/* Safe Zone Circle */}
        <Circle center={position} pathOptions={circleOptions.safe} radius={safe_radius_km * 1000} />

      </MapContainer>
    </div>
  );
};

export default ImpactMap;