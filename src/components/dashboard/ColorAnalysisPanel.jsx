import React, { useState } from "react";

import { Card } from "@/components/ui/card";

import { fmtQty, buildWindowTrend } from "@/lib/dashboardData";

import { ConsumoVendasChart } from "@/components/dashboard/ConsumoVendasChart";
import { PlanningCard } from "@/components/PlanningCard";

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

  return (

    <Card className="p-6 space-y-6">
      <div className="flex items-center justify-between">

  <div>

    <h2 className="text-2xl font-bold">
      {familia}
    </h2>

    <p className="text-muted-foreground">
      Cor:
      <strong className="ml-2">
        {cor.cor}
      </strong>
    </p>

  </div>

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

        <Card className="p-4">
    <p className="text-sm text-slate-500">Estoque</p>
    <p className="text-2xl font-bold">
        {fmtQty(cor.estoque)}
    </p>
</Card>

        <Card className="p-4">
    <p className="text-sm text-slate-500">
        Compras
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(cor.compras)}
    </p>
</Card>

        <Card className="p-4">
    <p className="text-sm text-slate-500">
        Ordens de Produção
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(cor.op)}
    </p>
</Card>

        <Card className="p-4">
    <p className="text-sm text-slate-500">
        Consumo
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(consumo)}
    </p>
</Card>

        <Card className="p-4">
    <p className="text-sm text-slate-500">
        Vendas
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(vendas)}
    </p>
</Card>

        <Card className="p-4">
    <p className="text-sm text-slate-500">
        Demanda
    </p>

    <p className="text-2xl font-bold">
        {fmtQty(demanda)}
    </p>
</Card>

      </div>

      <PlanningCard planejamento={cor.planejamento} />

      <div>

        <p className="text-sm font-medium mb-3">
          Janela de análise
        </p>

        <div className="flex flex-wrap gap-2">

          {WINDOWS.map((w) => (

            <button
              key={w.key}
              onClick={() => setWindowKey(w.key)}
              className={`px-4 py-2 rounded-lg border transition-all text-sm ${
                windowKey === w.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-white hover:bg-slate-100"
              }`}
            >
              {w.label}
            </button>

          ))}

        </div>

      </div>

      <div>

        <h3 className="font-semibold mb-3">
          Tendência de Consumo × Vendas ({windowLabel})
        </h3>

        <div className="rounded-xl border bg-white p-4">

          <ConsumoVendasChart
            data={trend}
          />

        </div>

      </div>
            <div>

        <div className="flex items-center justify-between mb-4">

          <h3 className="text-lg font-semibold">
            Produtos da Cor
          </h3>

          <span className="text-sm text-muted-foreground">
            {produtos.length} itens
          </span>

        </div>

        <div className="rounded-xl border overflow-x-auto">

          <table className="min-w-full text-sm">

            <thead className="bg-slate-100">

              <tr>

                <th className="text-left px-3 py-3">Código</th>

                <th className="text-left px-3 py-3">
                  Produto
                </th>

                <th className="text-right px-3 py-3">
                  Estoque
                </th>

                <th className="text-right px-3 py-3">
                  Compras
                </th>

                <th className="text-right px-3 py-3">
                  OP
                </th>

                <th className="text-right px-3 py-3">
                  Cobertura
                </th>

                <th className="text-right px-3 py-3">
                  Comprar
                </th>

                <th className="text-center px-3 py-3">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {produtos.length === 0 ? (

                <tr>

                  <td
                    colSpan={8}
                    className="py-10 text-center text-slate-400"
                  >

                    Nenhum produto encontrado.

                  </td>

                </tr>

              ) : (

                produtos.map((item) => (

                  <tr
    key={item.produto}
    className="border-t hover:bg-slate-50"
>

                    <td className="px-3 py-2">
                      {item.produto}
                    </td>

                    <td className="px-3 py-2">
                      {item.desc}
                    </td>

                    <td className="px-3 py-2 text-right">
                      {fmtQty(item.estoque)}
                    </td>

                    <td className="px-3 py-2 text-right">
                      {fmtQty(item.compras)}
                    </td>

                    <td className="px-3 py-2 text-right">
                      {fmtQty(item.op)}
                    </td>

                    <td className="px-3 py-2 text-right">
                      {item.planejamento?.coberturaMeses?.toFixed?.(1) ?? "-"}
                    </td>

                    <td className="px-3 py-2 text-right">
                      {fmtQty(item.planejamento?.sugestao)}
                    </td>

                    <td className="px-3 py-2 text-center">

                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          (item.planejamento?.sugestao || 0) > 0
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {(item.planejamento?.sugestao || 0) > 0 ? "Comprar" : "OK"}
                      </span>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>
          </Card>

  );

}