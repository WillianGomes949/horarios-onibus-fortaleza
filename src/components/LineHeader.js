import { RiMapPinTimeLine } from "@remixicon/react";
import React from "react";

const LineHeader = ({ linhaSelecionada, dados }) => {
  const horaParaMinutos = (hora) => {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
  };

  const getHorariosExtremos = () => {
    if (!dados || !Array.isArray(dados)) return [];

    return dados.map((posto) => {
      if (!posto.horarios || posto.horarios.length === 0) {
        return {
          posto: posto.postoControle,
          primeiroHorario: "--:--",
          ultimoHorario: "--:--",
        };
      }

      let horariosOrdenados;

      if (linhaSelecionada.tipoLinha === "Corujão") {
        horariosOrdenados = [...posto.horarios].sort(
          (a, b) => horaParaMinutos(a.horario) - horaParaMinutos(b.horario)
        );
      } else {
        horariosOrdenados = [...posto.horarios].sort((a, b) => {
          const minA = horaParaMinutos(a.horario);
          const minB = horaParaMinutos(b.horario);
          const ajustadoA = minA < 240 ? minA + 24 * 60 : minA;
          const ajustadoB = minB < 240 ? minB + 24 * 60 : minB;
          return ajustadoA - ajustadoB;
        });
      }

      return {
        posto: posto.postoControle,
        primeiroHorario: horariosOrdenados[0].horario,
        ultimoHorario: horariosOrdenados[horariosOrdenados.length - 1].horario,
      };
    });
  };

  const horariosExtremos = getHorariosExtremos();

  if (horariosExtremos.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <RiMapPinTimeLine className="text-secondary" size={22} />
        <h3 className="text-lg font-bold text-text-main">
          Funcionamento da Linha
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {horariosExtremos.map((extremo, index) => (
          <div
            key={index}
            className="bg-bg-input/60 rounded-radius p-4 border border-border border-l-4 border-l-secondary"
          >
            <h4
              className="font-bold text-text-main text-xs mb-3 uppercase tracking-wider truncate"
              title={extremo.posto}
            >
              {extremo.posto}
            </h4>

            <div className="flex justify-around items-center">
              <div className="text-center">
                <span className="block text-[11px] text-text-muted uppercase font-semibold mb-0.5">
                  Primeira Saída
                </span>
                <span className="block text-2xl md:text-3xl font-bold text-text-main tracking-tight font-mono">
                  {extremo.primeiroHorario}
                </span>
              </div>

              <div className="h-10 w-px bg-border"></div>

              <div className="text-center">
                <span className="block text-[11px] text-text-muted uppercase font-semibold mb-0.5">
                  Última Saída
                </span>
                <span className="block text-2xl md:text-3xl font-bold text-text-main tracking-tight font-mono">
                  {extremo.ultimoHorario}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LineHeader;