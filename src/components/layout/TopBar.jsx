import React from "react";

const TopBar = () => {
  return (
    <header className="flex items-center justify-between bg-slate-800 text-white px-6 py-3 shadow">
      <div className="flex items-center gap-3">
        <button className="text-sm font-semibold hover:underline">
          Menu
        </button>
        <span className="inline-block w-3.5 h-3.5 rounded-full bg-cyan-400" />
        <span className="text-sm font-medium">Caio</span>
      </div>
      <h1 className="text-lg font-semibold tracking-wide">
        Relatório de Vendas
      </h1>
      <div className="w-24" />
    </header>
  );
};

export default TopBar;
