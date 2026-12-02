'use client';

import { useMemo, useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { RiUserLocationFill, RiFocus3Line } from '@remixicon/react';

const createBlueDotIcon = () => {
  return L.divIcon({
    className: 'custom-user-marker',
    html: `
      <div class="relative flex items-center justify-center w-[40px] h-[40px]">
        <div class="absolute w-[16px] h-[16px] bg-[#00A2CE] rounded-full border-2 border-white z-10"></div>
        <div class="absolute w-full h-full bg-[#00A2CE] rounded-full opacity-30 animate-ping"></div>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -10]
  });
};

const CENTRO_FORTALEZA = [-3.7319, -38.5267];

function BotaoLocalizacao({ posicaoUsuario }) {
  const map = useMap();

  const handleLocalizar = () => {
    if (posicaoUsuario) {
      map.flyTo(posicaoUsuario, 16, {
        animate: true,
        duration: 1.5
      });
    } else {
      alert("Localização ainda não detectada ou permissão negada.");
    }
  };

  return (
    <div className="leaflet-bottom leaflet-right m-4 z-[1000] mb-16">
      <div className="leaflet-control">
        <button
          onClick={handleLocalizar}
          className="bg-bg-card text-text-main p-3 rounded-full hover:bg-bg-input focus:outline-none transition-colors border-2 border-border flex items-center justify-center cursor-pointer"
          title="Onde estou?"
          type="button"
        >
          <RiUserLocationFill className={posicaoUsuario ? 'text-accent' : 'text-text-muted'} size={18} />
        </button>
      </div>
    </div>
  );
}

function BotaoCentralizarRota({ bounds }) {
  const map = useMap();

  const handleCentralizar = () => {
    if (bounds && Object.keys(bounds).length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], animate: true, duration: 1.5 });
    }
  };

  return (
    <div className="leaflet-bottom leaflet-right m-4 z-[1000]">
      <div className="leaflet-control">
        <button
          onClick={handleCentralizar}
          className="bg-bg-card text-text-main p-3 rounded-full hover:bg-bg-input focus:outline-none transition-colors border-2 border-border flex items-center justify-center cursor-pointer"
          title="Centralizar rota"
          type="button"
        >
          <RiFocus3Line className="text-primary" size={18} />
        </button>
      </div>
    </div>
  );
}

function AjustarZoomInicial({ bounds }) {
  const map = useMap();
  const [jaAjustou, setJaAjustou] = useState(false);

  useEffect(() => {
    if (!jaAjustou && bounds && Object.keys(bounds).length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], animate: true, duration: 1.5 });
      setJaAjustou(true);
    }
  }, [bounds, map, jaAjustou]);

  return null;
}

export default function MapaOnibus({ dadosGeoJSON, numeroLinha, sentido }) {
  const [posicaoUsuario, setPosicaoUsuario] = useState(null);

  useEffect(() => {
    if ('geolocation' in navigator) {
      const geoId = navigator.geolocation.watchPosition(
        (position) => {
          setPosicaoUsuario([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.error("Erro GPS:", error),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(geoId);
    }
  }, []);

  const rotaFiltrada = useMemo(() => {
    if (!dadosGeoJSON || !dadosGeoJSON.features) return null;
    const numeroFormatado = numeroLinha.toString().padStart(3, '0');
    return dadosGeoJSON.features.find(feature => {
      const nome = feature.properties.Name || "";
      return nome.startsWith(`${numeroFormatado} -`) &&
        nome.toLowerCase().includes(sentido.toLowerCase());
    });
  }, [dadosGeoJSON, numeroLinha, sentido]);

  const bounds = useMemo(() => {
    if (!rotaFiltrada) return null;
    return L.geoJSON(rotaFiltrada).getBounds();
  }, [rotaFiltrada]);

  const corLinha = sentido === 'Ida' ? '#00A2CE' : '#F15A22';

  return (
    <div className="w-full h-full relative group">
      <MapContainer
        center={CENTRO_FORTALEZA}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {rotaFiltrada && (
          <>
            <GeoJSON
              key={rotaFiltrada.properties.Name}
              data={rotaFiltrada}
              style={{ color: corLinha, weight: 6, opacity: 0.9, lineCap: 'round' }}
            />
            <AjustarZoomInicial bounds={bounds} />
            <BotaoCentralizarRota bounds={bounds} />
          </>
        )}

        {posicaoUsuario && (
          <Marker position={posicaoUsuario} icon={createBlueDotIcon()}>
            <Popup>Você está aqui</Popup>
          </Marker>
        )}

        <BotaoLocalizacao posicaoUsuario={posicaoUsuario} />
      </MapContainer>
    </div>
  );
}