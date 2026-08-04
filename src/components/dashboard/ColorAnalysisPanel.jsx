import React, { useState } from "react";

import { Card } from "@/components/ui/card";

import { fmtQty, buildWindowTrend } from "@/lib/dashboardData";

import { ConsumoVendasChart } from "@/components/dashboard/ConsumoVendasChart";
import { PlanningCard } from "@/components/PlanningCard";
import { calculatePlanning } from "@/lib/planningEngine";


const WINDOWS = [
  { key: "consumo_1m", label: "Último mês" },
  { key: "consumo_3m", label: "Últimos 3 meses" },
  { key: "consumo_6m", label: "Últimos 6 meses" },
  { key: "consumo_12m", label: "Últimos 12 meses" },
];

export default function ColorAnalysisPanel({
  familia,
  cor,
  produtos = [],
  onBack,
}) {

  const [windowKey, setWindowKey] = useState("consumo_12m");

  const consumo = cor?.[windowKey] ?? 0;

  const vendasKey = windowKey.replace("consumo", "vendas");

  const vendas = cor?.[vendasKey] ?? 0;

  const trend = buildWindowTrend(
    cor.consumoByDay,
    cor.vendasByDay,
    windowKey
  );

  const demanda = consumo + vendas;
  const estoqueTotal =
  (cor?.estoque || 0) +
  (cor?.compras || 0) +
  (cor?.op || 0);

  const windowLabel =
    WINDOWS.find(w => w.key === windowKey)?.label || "";

    const meses = {
  consumo_1m: 1,
  consumo_3m: 3,
  consumo_6m: 6,
  consumo_12m: 12
}[windowKey];

const planejamentoAtual = calculatePlanning({
  origem: "Importado",
  estoque: cor.estoque,
  compras: cor.compras,
  op: cor.op,
  consumo_3m: consumo,
  vendas_3m: vendas,
  meses
});

  return (

    <Card className="p-6 space-y-6 h-full min-h-full">
      <div className="flex items-center justify-between">


  {onBack && (
    <button
      onClick={onBack}
      className="px-4 py-2 rounded-lg border hover:bg-slate-100"
    >
      Voltar
    </button>
  )}

</div>

      <div>

        <h2 className="text-2xl font-bold">
          {familia}
        </h2>

        <p className="text-muted-foreground">

          Cor selecionada:

          <strong className="ml-2">
            {cor.cor}
          </strong>

        </p>

      </div>
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">

        <Card className="
    p-4
    bg-white
    border-slate-300
    shadow-md
    hover:shadow-lg
    transition-all
">
    <p className="text-sm font-semibold uppercase tracking-wide text-slate-600">Estoque</p>
    <p className="text-2xl font-bold">
        {fmtQty(cor.estoque)}
    </p>
</Card>

        <Card className="p-3">
    <p className="text-sm text-slate-500">
        Compras
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(cor.compras)}
    </p>
</Card>

        <Card className="p-3">
    <p className="text-sm text-slate-500">
        Ordens de Produção
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(cor.op)}
    </p>
</Card>

        <Card className="p-3">
    <p className="text-sm text-slate-500">
        Consumo
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(consumo)}
    </p>
</Card>

        <Card className="p-3">
    <p className="text-sm text-slate-500">
        Vendas
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(vendas)}
    </p>
</Card>

        <Card className="p-3">
    <p className="text-sm text-slate-500">
        Demanda
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(demanda)}
    </p>
</Card>

      </div>

           <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 min-h-[563px]">

        {/* GRÁFICO */}
         <div className="xl:col-span-2 flex flex-col">

          <p className="text-sm font-medium mb-3">
            Janela de análise
          </p>

          <div className="flex flex-wrap gap-2 mb-3">

            {WINDOWS.map((w) => (

              <button
                key={w.key}
                onClick={() => setWindowKey(w.key)}
                className={`px-3 py-1 rounded-lg border text-sm ${
                  windowKey === w.key
                    ? "bg-primary text-primary-foreground"
                    : "bg-white hover:bg-slate-100"
                }`}
              >
                {w.label}
              </button>

            ))}

          </div>


          <h3 className="font-semibold mb-3">
            Tendência de Consumo × Vendas ({windowLabel})
          </h3>


          <div className="
    rounded-2xl
    border
    border-slate-300
    bg-white
    shadow-md
    p-6
    mt-8
">
    <ConsumoVendasChart data={trend} />
</div>

        </div>


        {/* PLANEJAMENTO */}
       <div className="mt-40">

  <PlanningCard
  planejamento={planejamentoAtual}
/>

</div>


      </div>


    </Card>


  );

}