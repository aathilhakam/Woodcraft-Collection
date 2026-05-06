import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    initMap: () => void;
    google: any;
  }
}

interface GoogleMapProps {
  isDarkMode: boolean;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ isDarkMode }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Maradana, Colombo coordinates
    const maradanaLocation = { lat: 6.9271, lng: 79.8612 };

    const initMap = () => {
      if (!mapRef.current || !window.google) return;

      const map = new window.google.maps.Map(mapRef.current, {
        center: maradanaLocation,
        zoom: 15,
        styles: isDarkMode ? [
          {
            elementType: "geometry",
            stylers: [{ color: "#212121" }]
          },
          {
            elementType: "labels.icon",
            stylers: [{ visibility: "off" }]
          },
          {
            elementType: "labels.text.fill",
            stylers: [{ color: "#757575" }]
          },
          {
            elementType: "labels.text.stroke",
            stylers: [{ color: "#212121" }]
          },
          {
            featureType: "administrative",
            elementType: "geometry",
            stylers: [{ color: "#757575" }]
          },
          {
            featureType: "administrative.country",
            elementType: "labels.text.fill",
            stylers: [{ color: "#9e9e9e" }]
          },
          {
            featureType: "administrative.land_parcel",
            stylers: [{ visibility: "off" }]
          },
          {
            featureType: "administrative.locality",
            elementType: "labels.text.fill",
            stylers: [{ color: "#bdbdbd" }]
          },
          {
            featureType: "poi",
            elementType: "labels.text.fill",
            stylers: [{ color: "#757575" }]
          },
          {
            featureType: "poi.park",
            elementType: "geometry",
            stylers: [{ color: "#181818" }]
          },
          {
            featureType: "poi.park",
            elementType: "labels.text.fill",
            stylers: [{ color: "#616161" }]
          },
          {
            featureType: "poi.park",
            elementType: "labels.text.stroke",
            stylers: [{ color: "#1b1b1b" }]
          },
          {
            featureType: "road",
            elementType: "geometry.fill",
            stylers: [{ color: "#2c2c2c" }]
          },
          {
            featureType: "road",
            elementType: "labels.text.fill",
            stylers: [{ color: "#8a8a8a" }]
          },
          {
            featureType: "road.arterial",
            elementType: "geometry",
            stylers: [{ color: "#373737" }]
          },
          {
            featureType: "road.highway",
            elementType: "geometry",
            stylers: [{ color: "#3c3c3c" }]
          },
          {
            featureType: "road.highway.controlled_access",
            elementType: "geometry",
            stylers: [{ color: "#4e4e4e" }]
          },
          {
            featureType: "road.local",
            elementType: "labels.text.fill",
            stylers: [{ color: "#616161" }]
          },
          {
            featureType: "transit",
            elementType: "labels.text.fill",
            stylers: [{ color: "#757575" }]
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#000000" }]
          },
          {
            featureType: "water",
            elementType: "labels.text.fill",
            stylers: [{ color: "#3d3d3d" }]
          }
        ] : []
      });

      // Custom marker using standard Marker
      const marker = new window.google.maps.Marker({
        position: maradanaLocation,
        map: map,
        title: "Design Doors - Maradana, Colombo",
        animation: window.google.maps.Animation.DROP
      });

      // Info window
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding: 10px; font-family: Arial, sans-serif;">
            <h4 style="margin: 0 0 5px 0; color: #10b981;">Design Doors</h4>
            <p style="margin: 0; color: #666;">
              Maradana, Colombo 10<br />
              Sri Lanka
            </p>
          </div>
        `
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });
    };

    // Initialize map when Google Maps API is loaded
    if (window.google && window.google.maps) {
      initMap();
    } else {
      window.initMap = initMap;
    }

    // Cleanup
    return () => {
      if (typeof window.initMap === 'function') {
        (window as any).initMap = undefined;
      }
    };
  }, [isDarkMode]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full rounded-lg"
      style={{ minHeight: '384px' }}
    />
  );
};

export default GoogleMap;
