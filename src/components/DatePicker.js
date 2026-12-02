import { RiCalendarEventLine } from "@remixicon/react";
import React from "react";

const DatePicker = ({ data, onDataChange }) => {
  return (
    <div className="w-full">
      <label
        htmlFor="data-consulta"
        className="text-xs font-bold text-text-muted tracking-wider mb-2 ml-1 flex items-center gap-1"
      >
        <RiCalendarEventLine size={14} className="text-primary" />
        Escolha a data
      </label>
      <input
        id="data-consulta"
        type="date"
        value={data}
        onChange={(e) => onDataChange(e.target.value)}
        className="w-full h-14 px-4 bg-bg-input text-text-main font-medium rounded-radius border border-border focus:outline-none focus:border-primary transition-colors text-base cursor-pointer"
        style={{ colorScheme: "light" }}
      />
    </div>
  );
};

export default DatePicker;