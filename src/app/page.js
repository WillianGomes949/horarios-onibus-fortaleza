"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { buscarLinhas, buscarHorarios } from "@/services/api";
import { RiBusFill, RiMapPin2Line } from "@remixicon/react";
import ResultsSection from "@/components/ResultsSection";
import SearchForm from "@/components/SearchForm";
import NetworkStatus from "@/components/NetworkStatus";
import DownloadPDF from "@/components/DownloadPDF";
import Clima from "@/components/Weather";
import { MarqueeComponent } from "@/components/fast";

export default function BusScheduleApp() {
  const [linha, setLinha] = useState("");
  const [linhas, setLinhas] = useState([]);
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingLinhas, setLoadingLinhas] = useState(false);
  const [error, setError] = useState(null);
  const [linhaSelecionada, setLinhaSelecionada] = useState(null);
  const [data, setData] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  useEffect(() => {
    const carregarLinhas = async () => {
      setLoadingLinhas(true);
      try {
        const linhasData = await buscarLinhas();
        setLinhas(linhasData);
      } catch (err) {
        setError("Erro ao carregar lista de linhas");
      } finally {
        setLoadingLinhas(false);
      }
    };

    carregarLinhas();
  }, []);

  const handleBuscarHorarios = async (
    linhaNumero,
    dataSelecionada,
    linhaInfo = null
  ) => {
    if (!linhaNumero) {
      setError("Por favor, selecione uma linha.");
      return;
    }

    setLoading(true);
    setError(null);
    setDados(null);

    try {
      const horarios = await buscarHorarios(linhaNumero, dataSelecionada);
      setDados(horarios);

      if (linhaInfo) {
        setLinhaSelecionada(linhaInfo);
      } else {
        const linhaEncontrada = linhas.find(
          (l) =>
            l.numero.toString() === linhaNumero ||
            parseInt(l.numero) === parseInt(linhaNumero)
        );
        setLinhaSelecionada(linhaEncontrada);
      }

      if (!horarios || horarios.length === 0) {
        setError(
          "Nenhum horário encontrado para esta linha na data selecionada."
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelecionarLinha = (linhaItem) => {
    setLinha(linhaItem.numero.toString());
    setLinhaSelecionada(linhaItem);
  };

  const currentYear = new Date().getFullYear();

  return (
    <main className="flex flex-col justify-center items-center min-h-screen px-3 py-6 md:py-10 relative">
      {/* Background sutil com textura do mapa */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Image
          src="/images/fortalezaMap.webp"
          alt="Mapa de Fortaleza"
          fill
          priority
          quality={85}
          className="object-cover opacity-15 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-bg-page/85" />
      </div>

      <NetworkStatus />

      {/* Container Principal - Flat Design */}
      <div className="w-full max-w-4xl bg-bg-card border-2 border-border rounded-radius p-5 md:p-8 space-y-6">

        {/* Cabeçalho */}
        <header className="flex flex-col items-center text-center border-b border-border pb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/15 text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
            <RiMapPin2Line size={14} />
            <span>Transporte Urbano • Fortaleza</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="bg-primary text-white p-3 rounded-xl">
              <RiBusFill size={32} />
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-text-main tracking-tight">
              Horários de Ônibus
            </h1>
          </div>

          <p className="text-sm md:text-base text-text-muted mt-2 max-w-md">
            Consulte rapidamente a programação oficial das linhas e planeje seu trajeto.
          </p>
        </header>

        {/* Formulário de Busca */}
        <section aria-label="Formulário de busca de linhas">
          <SearchForm
            linha={linha}
            data={data}
            linhas={linhas}
            loading={loading}
            loadingLinhas={loadingLinhas}
            onLinhaChange={setLinha}
            onDataChange={setData}
            onBuscarHorarios={handleBuscarHorarios}
            onSelecionarLinha={handleSelecionarLinha}
          />
        </section>

        {/* Barra de Ação (Exportar PDF) */}
        {dados && dados.length > 0 && (
          <div className="flex justify-end pt-2">
            <DownloadPDF
              dados={dados}
              linhaSelecionada={linhaSelecionada}
              data={data}
            />
          </div>
        )}

        {/* Seção de Resultados */}
        <section aria-live="polite">
          <ResultsSection
            dados={dados}
            loading={loading}
            error={error}
            linhaSelecionada={linhaSelecionada}
          />
        </section>

        {/* Informações Complementares (Clima e Avisos) */}
        <div className="pt-4 border-t border-border space-y-4">
          <section aria-label="Previsão do tempo">
            <Clima />
          </section>

          <section aria-label="Avisos rápidos">
            <MarqueeComponent />
          </section>
        </div>

        {/* Rodapé */}
        <footer className="text-center text-xs text-text-muted pt-2">
          Desenvolvido por{" "}
          <a
            href="https://www.williangomesdev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent hover:text-primary underline underline-offset-4 transition-colors"
          >
            Willian Gomes
          </a>{" "}
          &copy; {currentYear}
        </footer>
      </div>
    </main>
  );
}