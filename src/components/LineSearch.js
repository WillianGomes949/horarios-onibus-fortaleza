import { RiSearchLine, RiLoader5Fill, RiBusLine } from "@remixicon/react";
import React, { useRef } from "react";

const LineSearch = ({
  linha,
  linhasFiltradas,
  mostrarSugestoes,
  loadingLinhas,
  onLinhaChange,
  onSelecionarLinha,
  onFocus,
  onBlur,
}) => {
  const inputRef = useRef(null);

  const handleSelection = (linhaItem) => {
    onSelecionarLinha(linhaItem);
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  return (
    <div className="relative w-full">
      <label
        htmlFor="linha-onibus"
        className="text-xs font-bold text-text-muted tracking-wider mb-2 ml-1 flex items-center gap-1"
      >
        <RiBusLine size={14} className="text-primary" />
        Escolha sua linha
      </label>

      <div className="relative">
        <input
          ref={inputRef}
          id="linha-onibus"
          type="text"
          value={linha}
          onChange={(e) => onLinhaChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          disabled={loadingLinhas}
          placeholder={
            loadingLinhas
              ? "Carregando linhas..."
              : "Ex: 026, Antônio Bezerra..."
          }
          className="w-full h-14 pl-4 pr-11 bg-bg-input text-text-main font-medium rounded-radius border border-border focus:outline-none focus:border-primary transition-colors text-base placeholder:text-text-muted/60"
        />

        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted">
          {loadingLinhas ? (
            <RiLoader5Fill className="animate-spin text-primary" size={22} />
          ) : (
            <RiSearchLine size={22} />
          )}
        </div>
      </div>

      {/* Sugestões de Linhas (Dropdown Flat) */}
      {mostrarSugestoes && linhasFiltradas.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-bg-card border-2 border-border rounded-radius max-h-[60vh] overflow-y-auto">
          {linhasFiltradas.map((linhaItem) => (
            <div
              key={linhaItem.numero}
              className="p-3.5 hover:bg-bg-input/70 cursor-pointer border-b border-border last:border-b-0 transition-colors active:bg-bg-input"
              onMouseDown={() => handleSelection(linhaItem)}
            >
              <div className="flex items-center gap-3">
                <span className="bg-primary text-white font-bold px-2.5 py-1 rounded-lg text-sm min-w-14 text-center">
                  {linhaItem.numero}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-text-main text-sm md:text-base truncate">
                    {linhaItem.nome}
                  </p>
                  <p className="text-xs text-text-muted truncate mt-0.5">
                    {linhaItem.tipoLinha}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LineSearch;