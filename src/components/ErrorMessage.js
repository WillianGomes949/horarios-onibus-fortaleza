import { RiSpam2Line } from "@remixicon/react";
import React from "react";

const ErrorMessage = ({ message }) => {
  return (
    <div className="flex items-center gap-3.5 bg-red-600/10 border border-red-600/30 text-text-main p-4 rounded-radius">
      <div className="text-danger shrink-0">
        <RiSpam2Line size={28} />
      </div>

      <div className="text-left">
        <p className="font-bold text-danger/80 text-xs uppercase tracking-wider">
          Ocorreu um erro
        </p>
        <p className="text-text-main text-sm mt-0.5">{message}</p>
      </div>
    </div>
  );
};

export default ErrorMessage;