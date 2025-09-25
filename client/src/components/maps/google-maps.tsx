import { useEffect, useRef } from "react";

interface Agency {
  id: number;
  name: string;
  coordinates: { lat: number; lng: number };
  address: string;
  phone: string;
  email: string;
}

interface GoogleMapsProps {
  agencies: Agency[];
}

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

export default function GoogleMaps({ agencies }: GoogleMapsProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    const loadGoogleMaps = () => {
      if (window.google && window.google.maps) {
        initializeMap();
        return;
      }

      // Check if script is already loading
      if (document.querySelector('script[src*="maps.googleapis.com"]')) {
        return;
      }

      const script = document.createElement('script');
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY';
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
      script.async = true;
      script.defer = true;
      
      window.initMap = initializeMap;
      
      script.onerror = () => {
        console.error('Failed to load Google Maps API');
        showMapError();
      };
      
      document.head.appendChild(script);
    };

    const initializeMap = () => {
      if (!mapRef.current || !window.google) return;

      // Center on West Africa
      const center = { lat: 6.0, lng: 1.0 };
      
      const map = new window.google.maps.Map(mapRef.current, {
        zoom: 6,
        center: center,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP,
        styles: [
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#90e0ef" }]
          },
          {
            featureType: "landscape",
            elementType: "geometry",
            stylers: [{ color: "#f8f9fa" }]
          }
        ]
      });

      mapInstanceRef.current = map;

      // Add markers for each agency
      agencies.forEach((agency) => {
        const marker = new window.google.maps.Marker({
          position: agency.coordinates,
          map: map,
          title: agency.name,
          icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
              <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" fill="#0396c7" stroke="#01356d" stroke-width="4"/>
                <text x="20" y="26" text-anchor="middle" fill="white" font-size="16">🐟</text>
              </svg>
            `),
            scaledSize: new window.google.maps.Size(40, 40),
            anchor: new window.google.maps.Point(20, 20)
          }
        });

        const infoWindow = new window.google.maps.InfoWindow({
          content: `
            <div style="max-width: 200px; font-family: system-ui, sans-serif;">
              <h3 style="margin: 0 0 8px 0; color: #01356d; font-weight: 600;">${agency.name}</h3>
              <p style="margin: 4px 0; font-size: 14px; color: #666;">📍 ${agency.address}</p>
              <p style="margin: 4px 0; font-size: 14px; color: #666;">📞 ${agency.phone}</p>
              <p style="margin: 4px 0; font-size: 14px; color: #666;">📧 ${agency.email}</p>
              <div style="margin-top: 8px;">
                <a href="https://maps.google.com?q=${agency.coordinates.lat},${agency.coordinates.lng}" 
                   target="_blank" 
                   style="color: #0396c7; text-decoration: none; font-size: 14px;">
                  Voir sur Google Maps →
                </a>
              </div>
            </div>
          `
        });

        marker.addListener('click', () => {
          infoWindow.open(map, marker);
        });
      });
    };

    const showMapError = () => {
      if (mapRef.current) {
        mapRef.current.innerHTML = `
          <div style="display: flex; flex-col; align-items: center; justify-content: center; height: 100%; background: #f8f9fa; border-radius: 8px; padding: 2rem; text-align: center;">
            <div style="font-size: 48px; margin-bottom: 16px;">🗺️</div>
            <h3 style="margin: 0 0 8px 0; color: #01356d;">Carte Google Maps</h3>
            <p style="margin: 0; color: #666; font-size: 14px;">Nos agences: Cotonou, Abidjan, Lomé</p>
            <p style="margin: 8px 0 0 0; color: #999; font-size: 12px;">Carte non disponible pour le moment</p>
          </div>
        `;
      }
    };

    loadGoogleMaps();

    return () => {
      // Cleanup if needed
      if (mapInstanceRef.current) {
        mapInstanceRef.current = null;
      }
    };
  }, [agencies]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-64 bg-muted rounded-lg"
      data-testid="google-maps-container"
      style={{ minHeight: '400px' }}
    >
      {/* Fallback content while loading */}
      <div className="w-full h-full flex items-center justify-center bg-muted rounded-lg">
        <div className="text-center text-foreground/60">
          <div className="text-4xl mb-2">🗺️</div>
          <p>Chargement de la carte...</p>
        </div>
      </div>
    </div>
  );
}
