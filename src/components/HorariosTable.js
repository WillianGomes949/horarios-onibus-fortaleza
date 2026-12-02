import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiWheelchairFill,
  RiTimeLine,
  RiTimerFlashLine,
  RiMapPin2Line,
} from "@remixicon/react";
import LineHeader from "./LineHeader";

const MapaOnibus = dynamic(() => import("./MapaOnibus"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-bg-input animate-pulse rounded-radius flex flex-col items-center justify-center text-text-muted gap-3 border border-dashed border-border">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <span className="text-sm font-medium">Carregando mapa...</span>
    </div>
  ),
});

const HorariosTable = ({ dados, linhaSelecionada }) => {
  const [tabelasVisiveis, setTabelasVisiveis] = useState({});
  const [proximosHorarios, setProximosHorarios] = useState([]);
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [sentidoMapa, setSentidoMapa] = useState("Ida");
  const [loadingMap, setLoadingMap] = useState(true);

  useEffect(() => {
    if (!dados || dados.length === 0) return;

    const agora = new Date();
    const horaAtual =
      agora.getHours().toString().padStart(2, "0") +
      ":" +
      agora.getMinutes().toString().padStart(2, "0");

    const todosHorarios = [];

    dados.forEach((posto) => {
      posto.horarios.forEach((horarioObj) => {
        todosHorarios.push({
          posto: posto.postoControle,
          horario: horarioObj.horario,
          tabela: horarioObj.tabela,
          acessivel: horarioObj.acessivel === "sim",
          timestamp: new Date(`2000-01-01T${horarioObj.horario}`).getTime(),
        });
      });
    });

    const horariosFuturos = todosHorarios
      .filter((h) => h.timestamp >= new Date(`2000-01-01T${horaAtual}`).getTime())
      .sort((a, b) => a.timestamp - b.timestamp)
      .slice(0, 4);

    setProximosHorarios(horariosFuturos);
  }, [dados]);

  useEffect(() => {
    fetch("/mergedfile.geojson")
      .then((res) => res.json())
      .then((data) => {
        setGeoJsonData(data);
        setLoadingMap(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar rotas do mapa:", err);
        setLoadingMap(false);
      });
  }, []);

  const toggleTabela = (postoIndex) => {
    setTabelasVisiveis((prev) => ({
      ...prev,
      [postoIndex]: !prev[postoIndex],
    }));
  };

  if (!dados || dados.length === 0) return null;

  const linhaSafe = linhaSelecionada || {
    numero: "?",
    nome: "Linha não identificada",
    tipoLinha: "Urbano",
  };

  return (
    <div className="space-y-8 py-2">
      {/* Cabeçalho da Linha */}
      <div className="text-center bg-bg-input/50 p-5 rounded-radius border border-border">
        <span className="inline-block px-3 py-1 bg-secondary/15 text-secondary text-xs font-bold uppercase tracking-wider rounded-full mb-2">
          {linhaSafe.tipoLinha}
        </span>
        <h2 className="text-3xl font-black text-primary tracking-tight">
          {linhaSafe.numero}
        </h2>
        <p className="text-sm md:text-base font-semibold text-text-main mt-1 uppercase">
          {linhaSafe.nome}
        </p>
      </div>

      {/* Próximos Horários (Cards de Destaque) */}
      {proximosHorarios.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <RiTimerFlashLine className="text-primary" size={22} />
            <h3 className="text-lg font-bold text-text-main">
              Próximas Saídas
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {proximosHorarios.map((horario, index) => {
              const isFirst = index === 0;
              return (
                <div
                  key={index}
                  className={`relative p-3.5 rounded-radius border flex flex-col justify-between min-h-[115px] transition-colors ${isFirst
                      ? "bg-primary text-white border-primary"
                      : "bg-bg-input/60 text-text-main border-border"
                    }`}
                >
                  {isFirst && (
                    <span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                    </span>
                  )}
                  <div
                    className={`text-xs font-semibold truncate pr-4 ${isFirst ? "text-white/90" : "text-text-muted"
                      }`}
                  >
                    {horario.posto}
                  </div>
                  <div className="text-3xl font-bold tracking-tight my-1 font-mono">
                    {horario.horario}
                  </div>
                  <div
                    className={`flex items-center justify-between text-xs font-medium ${isFirst ? "text-white/90" : "text-text-muted"
                      }`}
                  >
                    <span>Tab: {horario.tabela}</span>
                    {horario.acessivel && <RiWheelchairFill size={16} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Header Intermediário */}
      <LineHeader linhaSelecionada={linhaSafe} dados={dados} />

      {/* Tabelas Completas (Acordeão) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <RiTimeLine className="text-primary" size={22} />
          <h3 className="text-lg font-bold text-text-main">
            Quadro Completo
          </h3>
        </div>

        <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-2 md:gap-4 items-start">
          {dados.map((posto, index) => (
            <div
              key={index}
              className="bg-bg-card rounded-radius overflow-hidden border border-border"
            >
              <button
                type="button"
                onClick={() => toggleTabela(index)}
                className="w-full p-4 flex items-center justify-between hover:bg-bg-input/50 transition-colors cursor-pointer"
              >
                <div className="text-left overflow-hidden">
                  <span className="text-[11px] text-text-muted uppercase font-bold tracking-wider">
                    Saída de
                  </span>
                  <h4 className="font-bold text-text-main truncate pr-4">
                    {posto.postoControle}
                  </h4>
                </div>
                <div className="text-primary bg-primary/10 p-1.5 rounded-lg">
                  {tabelasVisiveis[index] ? (
                    <RiArrowUpSLine size={22} />
                  ) : (
                    <RiArrowDownSLine size={22} />
                  )}
                </div>
              </button>

              {tabelasVisiveis[index] && (
                <div className="p-4 bg-bg-page/50 border-t border-border max-h-96 overflow-y-auto">
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                    {posto.horarios.map((horario, hIndex) => (
                      <div
                        key={hIndex}
                        className="bg-bg-card text-text-main border border-border rounded-lg py-2 text-center font-mono font-bold text-sm hover:bg-primary hover:border-primary hover:text-white transition-colors cursor-default"
                      >
                        {horario.horario}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Seção do Mapa */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <RiMapPin2Line className="text-accent" size={22} />
          <h3 className="text-lg font-bold text-text-main">
            Mapa do Trajeto
          </h3>
        </div>

        {/* Controles de Sentido */}
        <div className="bg-bg-input/60 p-1.5 rounded-radius border border-border">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSentidoMapa("Ida")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${sentidoMapa === "Ida"
                  ? "bg-accent text-white"
                  : "bg-transparent text-text-muted hover:bg-bg-card/60"
                }`}
            >
              <span>Ida</span>
              <span>➝</span>
            </button>
            <button
              type="button"
              onClick={() => setSentidoMapa("Volta")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${sentidoMapa === "Volta"
                  ? "bg-primary text-white"
                  : "bg-transparent text-text-muted hover:bg-bg-card/60"
                }`}
            >
              <span>←</span>
              <span>Volta</span>
            </button>
          </div>
        </div>

        {/* Componente do Mapa */}
        <div className="h-[420px] w-full relative rounded-radius overflow-hidden border border-border bg-bg-input">
          {loadingMap ? (
            <div className="absolute inset-0 flex items-center justify-center text-text-muted text-sm font-medium">
              Carregando mapa...
            </div>
          ) : (
            <MapaOnibus
              dadosGeoJSON={geoJsonData}
              numeroLinha={linhaSafe.numero}
              sentido={sentidoMapa}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default HorariosTable;