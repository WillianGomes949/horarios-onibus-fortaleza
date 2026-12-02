import React from "react";
import { RiSearchEyeLine, RiTimeZoneFill } from "@remixicon/react";

const EmptyState = ({ type = "initial" }) => {
  const isInitial = type === "initial";

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[200px] bg-bg-input/40 rounded-radius border border-dashed border-border">
      <div className="bg-bg-card p-4 rounded-full mb-4 border border-border">
        {isInitial ? (
          <RiTimeZoneFill size={36} className="text-primary" />
        ) : (
          <RiSearchEyeLine size={36} className="text-secondary" />
        )}
      </div>
      <h3 className="text-lg font-bold text-text-main mb-1.5">
        {isInitial ? "Vamos encontrar seu ônibus" : "Nada encontrado"}
      </h3>
      <p className="text-sm max-w-xs mx-auto text-text-muted leading-relaxed">
        {isInitial
          ? "Digite o número ou nome da linha acima para consultar os horários."
          : "Não encontramos horários para esta combinação de linha e data."}
      </p>
    </div>
  );
};

export default EmptyState;