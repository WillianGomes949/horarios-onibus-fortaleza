// ResultsSection.js
import React from "react";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import HorariosTable from "./HorariosTable";
import EmptyState from "./EmptyState";

const ResultsSection = ({ dados, loading, error, linhaSelecionada }) => {
  return (
    <div className="w-full">
      {!dados && !loading && !error && (
        <div className="mt-4">
          <EmptyState type="initial" />
        </div>
      )}

      {error && (
        <div className="mt-4">
          <ErrorMessage message={error} />
        </div>
      )}

      {loading && (
        <div className="py-8 flex justify-center">
          <LoadingSpinner />
        </div>
      )}

      {dados && !loading && (
        <>
          {dados.length > 0 ? (
            <div className="flex flex-col gap-6 mt-2">
              <HorariosTable dados={dados} linhaSelecionada={linhaSelecionada} />
            </div>
          ) : (
            <EmptyState type="noResults" />
          )}
        </>
      )}
    </div>
  );
};

export default ResultsSection;