// tempo.js
"use client";
import React, { useState, useEffect } from "react";
import { RiSunLine, RiUmbrellaLine } from "@remixicon/react";

const Tempo = ({ latitude = -3.7172, longitude = -38.5431 }) => {
  const [tempoData, setTempoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTempoData = async () => {
      setLoading(true);
      setError(null);

      const params = {
        hourly: [
          "temperature_2m",
          "precipitation_probability",
          "uv_index",
        ].join(","),
      };
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=${params.hourly}`;

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Erro na rede.");
        }
        const data = await response.json();

        const now = new Date();
        const currentIndex = data.hourly.time.findIndex(
          (time) => new Date(time) >= now
        );

        const index = currentIndex !== -1 ? currentIndex : 0;

        setTempoData({
          temperature: data.hourly.temperature_2m[index],
          precipitation: data.hourly.precipitation_probability[index],
          uvIndex: Math.round(data.hourly.uv_index[index]),
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTempoData();
  }, [latitude, longitude]);

  const getUvColor = (uv) => {
    if (uv <= 2) return "bg-secondary text-white";
    if (uv <= 5) return "bg-amber-400 text-text-main";
    if (uv <= 7) return "bg-primary text-white";
    return "bg-red-600 text-white";
  };

  if (loading || error || !tempoData) return null;

  return (
    <>
      {tempoData.precipitation > 0 && (
        <div
          className="flex items-center gap-1 text-xs font-semibold text-text-muted"
          title="Chance de Chuva"
        >
          <RiUmbrellaLine size={14} className="text-accent" />
          <span>{tempoData.precipitation}%</span>
        </div>
      )}

      {tempoData.uvIndex > 0 && (
        <div
          className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ${getUvColor(
            tempoData.uvIndex
          )}`}
          title={`Índice UV: ${tempoData.uvIndex}`}
        >
          <RiSunLine size={12} />
          <span>UV {tempoData.uvIndex}</span>
        </div>
      )}
    </>
  );
};

export default Tempo;