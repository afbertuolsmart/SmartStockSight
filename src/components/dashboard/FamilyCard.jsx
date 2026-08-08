import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { fmtQty } from '@/lib/dashboardData';
import { PlanningCard } from "../PlanningCard";


export function FamilyCard({
  family,
  onSelectColor,
  forceExpanded,
  selectedCorName,
  onOpenFamily
}) {

  console.log(
  family.familia,
  family.grupo,
  family.consumo
);
  const [expanded, setExpanded] = useState(false);
  const isExpanded = forceExpanded ? true : expanded;

  const origemColor = family.origem === 'Importado'
    ? 'bg-red-100 text-red-700 border-red-200'
    : family.origem === 'Misto'
    ? 'bg-amber-100 text-amber-700 border-amber-200'
    : 'bg-blue-100 text-blue-700 border-blue-200';

const handleHeaderClick = () => {

    if (!onOpenFamily) {
    setExpanded(!expanded);
    return;
  }
  

  if (forceExpanded) {
    onOpenFamily(null);
    return;
  }

  onOpenFamily({
    familia: family.familia,
    origem: family.origem
  });

};

  return (
    <Card className="overflow-hidden">
      <div
  className={`p-4 transition-colors ${forceExpanded ? '' : 'cursor-pointer hover:bg-slate-50'}`}
  onClick={() => {
    console.log("CLIQUE NA FAMÍLIA");

    handleHeaderClick();
  }}
>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {isExpanded
              ? <ChevronDown className="h-4 w-4 text-muted-foreground" />
              : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
            <h3 className="font-semibold text-base">{family.familia}</h3>
            <span className="text-xs text-muted-foreground">({family.cores.length} cores)</span>
          </div>
          <Badge variant="outline" className={origemColor}>{family.origem}</Badge>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-blue-700">Estoque Geral</span>
            <span className="text-xl font-bold text-blue-700">{fmtQty(family.estoqueGeral)}</span>
          </div>
          <div className="flex gap-3 mt-1 text-xs text-blue-600">
            <span>Estoque: {fmtQty(family.estoque)}</span>
            <span>Compras: {fmtQty(family.compras)}</span>
            <span>OP: {fmtQty(family.op)}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-green-50 rounded-lg p-2">
            <p className="text-xs text-green-600">Vendas (12m)</p>
            <p className="font-semibold text-green-700">{fmtQty(family.vendas)}</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-2">
            <p className="text-xs text-orange-600">Consumo (12m)</p>
            <p className="font-semibold text-orange-700">
  {family.consumo}
</p>
          </div>
        </div>
        <PlanningCard
  planejamento={family.planejamento}
  grupo={family.grupo}
/>

        {(family.estoqueRS > 0 || family.estoqueSC > 0) && (
          <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
            <span>RS (SMT): <strong>{fmtQty(family.estoqueRS)}</strong></span>
            <span>SC (SM3): <strong>{fmtQty(family.estoqueSC)}</strong></span>
          </div>
        )}
      </div>

      {isExpanded && (
  <div className="border-t bg-slate-50 p-3">

    <div className="max-h-[650px] overflow-y-auto overflow-x-auto rounded-lg border">

      <table className="w-full text-sm">

        <thead className="sticky top-0 z-10 bg-slate-100">

          <tr className="border-b text-slate-600">

            <th className="text-left p-2">Cor</th>
            <th className="text-right p-2">Estoque</th>
            <th className="text-right p-2">Compras</th>
            <th className="text-right p-2">OP</th>
            <th className="text-right p-2">Vendas</th>
            <th className="text-right p-2">Cons.1m</th>
            <th className="text-right p-2">Cons.3m</th>
            <th className="text-right p-2">Cons.6m</th>
            <th className="text-right p-2">Cons.12m</th>
            <th className="text-right p-2">Cob.</th>

          </tr>

        </thead>

        <tbody>

          {family.cores.map(cor => (

            <tr
              key={cor.cor}
              className="border-b hover:bg-blue-50 cursor-pointer transition-colors"
              onClick={() =>
                onSelectColor(
                  family.familia,
                  family.origem,
                  cor.cor
                )
              }
            >

              <td className="p-2 font-medium">
                {cor.cor}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.estoque)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.compras)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.op)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.vendas)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.consumo_1m)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.consumo_3m)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.consumo_6m)}
              </td>

              <td className="text-right p-2">
                {fmtQty(cor.consumo_12m)}
              </td>

              <td className="text-right p-2">
                {cor.planejamento?.coberturaMeses?.toFixed(1)}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}
    </Card>
  );
}