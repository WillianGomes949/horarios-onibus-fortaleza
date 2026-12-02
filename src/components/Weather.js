// Weather.js
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { buscarClima } from "@/services/api";
import { RiMapPinLine, RiWindyLine } from "@remixicon/react";
import Tempo from "./tempo";

const Clima = () => {
  const [clima, setClima] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClima = async () => {
      try {
        const data = await buscarClima();
        setClima(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchClima();
  }, []);

  if (loading)
    return (
      <div className="bg-bg-input/60 rounded-radius p-4 h-32 animate-pulse flex items-center justify-center border border-border">
        <span className="text-text-muted text-sm font-medium">
          Carregando clima...
        </span>
      </div>
    );

  if (error || !clima) return null;

  return (
    <div className="bg-bg-input/60 border border-border rounded-radius p-4">
      <div className="flex justify-between items-center text-text-main">
        <div>
          <div className="flex items-center gap-1 text-secondary text-xs font-bold uppercase mb-1 tracking-wider">
            <RiMapPinLine size={14} />
            <span>{clima.name}</span>
          </div>
          <div className="text-3xl md:text-4xl font-bold tracking-tight">
            {Math.round(clima.main.temp)}°
          </div>
          <div className="text-xs md:text-sm text-text-muted font-medium">
            Sensação {Math.round(clima.main.feels_like)}°
          </div>
        </div>

        <div className="flex flex-col items-center px-3 py-2.5 rounded-xl bg-border">
          <Image
            src={`https://openweathermap.org/img/wn/${clima.weather[0].icon}@2x.png`}
            alt={clima.weather[0].description}
            width={52}
            height={52}
          />
          <span className="text-xs capitalize font-semibold text-center max-w-24 leading-tight text-text-muted">
            {clima.weather[0].description}
          </span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-1 text-xs font-semibold text-text-muted">
          <RiWindyLine size={14} className="text-primary" />
          <span>{clima.wind.speed} m/s</span>
        </div>
        <Tempo />
      </div>
    </div>
  );
};

export default Clima;