import Link from "next/link";
import { RiBusWifiLine, RiSearchLine } from "@remixicon/react";
import Image from "next/image";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 text-center relative">
      {/* Background sutil */}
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

      {/* Card Flat Centralizado */}
      <div className="w-full max-w-lg bg-bg-card border-2 border-border rounded-radius p-8 md:p-10">
        {/* Ícone de Alerta */}
        <div className="relative mb-6 inline-flex items-center justify-center">
          <div className="bg-primary/15 p-5 rounded-2xl border border-primary/30">
            <RiBusWifiLine size={56} className="text-primary" />
          </div>
        </div>

        {/* Código de Erro */}
        <span className="block text-sm font-bold uppercase tracking-widest text-secondary mb-1">
          Erro 404 • Fora de Rota
        </span>

        {/* Título */}
        <h1 className="text-2xl md:text-3xl font-bold text-text-main mb-3">
          Você desceu no ponto errado!
        </h1>

        {/* Descrição */}
        <p className="text-text-muted text-base leading-relaxed mb-8">
          Essa página não existe ou foi desativada. Parece que você pegou um atalho que não está no nosso itinerário.
        </p>

        {/* Ação Principal */}
        <Link
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-radius bg-primary text-white font-semibold hover:bg-primary-hover transition-colors"
        >
          <RiSearchLine size={20} />
          Voltar e Buscar Linha
        </Link>
      </div>
    </main>
  );
}