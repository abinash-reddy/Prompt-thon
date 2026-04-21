import React from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '1rem'
};

const defaultCenter = {
  lat: 17.3850,
  lng: 78.4867
};

// Mock markers for healthy places in Hyderabad
const healthyMarkers = [
  { id: 1, name: "The Millet Marvels", position: { lat: 17.4435, lng: 78.3772 }, type: "Millet" },
  { id: 2, name: "Organic Dhaba", position: { lat: 17.4065, lng: 78.4691 }, type: "Healthy" },
  { id: 3, name: "Smart Breakfast Hub", position: { lat: 17.3616, lng: 78.4747 }, type: "Tiffin" },
];

const MapService = () => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""
  });

  const [map, setMap] = React.useState(null);

  const onLoad = React.useCallback(function callback(m) {
    setMap(m);
  }, []);

  const onUnmount = React.useCallback(function callback(m) {
    setMap(null);
  }, []);

  if (!isLoaded) return (
    <div className="w-full h-[400px] bg-slate-100 animate-pulse rounded-2xl flex items-center justify-center text-slate-400 font-medium">
      Loading Maps...
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-slate-800">Nearby Healthy Spots</h4>
        <div className="flex gap-2 text-[10px] uppercase font-bold text-slate-400">
          <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500"></div> Restaurant</span>
          <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Millet Hub</span>
        </div>
      </div>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={defaultCenter}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          styles: [
            {
              "featureType": "poi",
              "stylers": [{ "visibility": "off" }]
            }
          ]
        }}
      >
        {healthyMarkers.map(marker => (
          <Marker 
            key={marker.id} 
            position={marker.position} 
            title={marker.name}
            label={{
              text: marker.name[0],
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        ))}
      </GoogleMap>
    </div>
  );
};

export default React.memo(MapService);
