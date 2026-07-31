import React, { useState } from "react";

export default function KpiDetail({ type, families }) {
  if (!type || !families?.length) return null;

  const itens = families.flatMap(grupo =>
    grupo.familias.flatMap(fam =>
      fam.cores.flatMap(cor => cor.itens)
    )
  );

  const [periodo, setPeriodo] = useState(12);

const vendaField = {
  3: "vendas_3m",
  6: "vendas_6m",
  12: "vendas_12m",
}[periodo];

const consumoField = {
  3: "consumo_3m",
  6: "consumo_6m",
  12: "consumo_12m",
}[periodo];

  let rows = [];

  switch (type) {

  case "Vendas":
  case "Vendas (12 meses)":
    rows = [...itens]
      .sort((a, b) => (b[vendaField] || 0) - (a[vendaField] || 0))
      .slice(0, 5);
    break;

  case "Consumo":
  case "Consumo (12 meses)":
    rows = [...itens]
      .sort((a, b) => (b[consumoField] || 0) - (a[consumoField] || 0))
      .slice(0, 5);
    break;

  case "Estoque":
  case "Estoque Geral":
    rows = [...itens]
      .sort((a, b) => (b.estoque + b.compras + b.op) - (a.estoque + a.compras + a.op))
      .slice(0, 5);
    break;

  case "Estoque Físico":
    rows = [...itens]
      .sort((a, b) => (b.estoque || 0) - (a.estoque || 0))
      .slice(0, 5);
    break;

  case "Compras":
  case "Compras em Aberto":
    rows = [...itens]
      .sort((a, b) => (b.compras || 0) - (a.compras || 0))
      .slice(0, 5);
    break;

  case "Ordens de Produção":
  case "Produção":
  case "OP":
    rows = [...itens]
      .sort((a, b) => (b.op || 0) - (a.op || 0))
      .slice(0, 5);
    break;

  default:
    rows = [];
}

  return (
    <div className="mt-6 rounded-2xl border bg-white shadow-lg overflow-hidden">
      <div className="border-b px-6 py-4 flex items-center justify-between">
  <h2 className="text-xl font-bold">{type}</h2>

  {(type.includes("Venda") || type.includes("Consumo")) && (
    <select
      value={periodo}
      onChange={(e) => setPeriodo(Number(e.target.value))}
      className="rounded-lg border px-3 py-2 text-sm"
    >
      <option value={3}>Últimos 3 meses</option>
      <option value={6}>Últimos 6 meses</option>
      <option value={12}>Últimos 12 meses</option>
    </select>
  )}
</div>

      <table className="w-full">
        <thead className="bg-slate-50">
  <tr>
    <th className="p-3 text-left">#</th>
    <th className="p-3 text-left">Código</th>
    <th className="p-3 text-left">Produto</th>
    <th className="p-3 text-right">Quantidade</th>

    {type.includes("Venda") && (
      <th className="p-3 text-right">Preço Médio</th>
    )}
  </tr>
</thead>

        <tbody>
          {rows.map((r, i) => (
            <tr key={r.produto} className="border-t hover:bg-slate-50">
              <td className="p-3 font-semibold">
                {["🥇", "🥈", "🥉", "4º", "5º"][i]}
              </td>

              <td className="p-3">{r.produto}</td>

              <td className="p-3">{r.desc}</td>

              <td className="p-3 text-right font-semibold">
                {
  (
    type.includes("Venda")
  ? r[vendaField]
  : type.includes("Consumo")
  ? r[consumoField]
      : type.includes("Compra")
      ? r.compras
      : type.includes("Produ")
      ? r.op
      : type.includes("OP")
      ? r.op
      : type.includes("Físico")
      ? r.estoque
      : (r.estoque + r.compras + r.op)
  ).toLocaleString("pt-BR")
}
              </td>
              {type.includes("Venda") && (
  <td className="p-3 text-right font-semibold text-emerald-700">
    {(r[`precoMedio_${periodo}m`] || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    })}
  </td>
)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}