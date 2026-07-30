import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  CheckCircle2,
  ShoppingCart,
  Clock
} from "lucide-react";

function getStatus(status, isBeiraRio) {
  switch (status) {
    case "CRÍTICO":
      return {
        color: "bg-red-100 text-red-700 border-red-200",
        icon: AlertTriangle,
        titulo: "Compra imediata"
      };

    case "COMPRAR":
      return {
        color: "bg-amber-100 text-amber-700 border-amber-200",
        icon: ShoppingCart,
        titulo: "Planejar compra"
      };

    default:
      return {
        color: "bg-green-100 text-green-700 border-green-200",
        icon: CheckCircle2,
        titulo: "Estoque saudável"
      };
  }
}

function fmt(numero) {
  return (numero || 0).toLocaleString("pt-BR", {
    maximumFractionDigits: 1
  });
}

export function PlanningCard({ planejamento, grupo }) {

  if (!planejamento) return null;
  const isBeiraRio = grupo === "BEIRA RIO";

  const status = getStatus(planejamento.status, isBeiraRio);
  const Icon = status.icon;

  return (
    <Card className="mt-4 border-l-4 border-l-indigo-600">

      <div className="p-4">

        <div className="flex items-center justify-between mb-4">

          <div>
            <h3 className="font-semibold text-sm">
  {isBeiraRio
    ? "Planejamento de Produção"
    : "Planejamento de Compras"}
</h3>

            <p className="text-xs text-muted-foreground">
              Sugestão automática
            </p>
          </div>

          <Badge className={status.color}>
            <Icon className="h-3 w-3 mr-1" />
            {planejamento.status}
          </Badge>

        </div>

        <div className="grid grid-cols-2 gap-3">

          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
              Cobertura
            </p>

            <p className="font-bold text-lg">
              {planejamento.coberturaMeses.toFixed(1)} meses
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
              Lead Time
            </p>

            <p className="font-bold text-lg">
              {planejamento.leadTime} dias
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
              Estoque mínimo
            </p>

            <p className="font-bold">
              {fmt(planejamento.estoqueMinimo)}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-3">
            <p className="text-xs text-muted-foreground">
  {isBeiraRio ? "Produzir" : "Comprar"}
</p>

            <p className="font-bold text-indigo-700">
              {fmt(planejamento.quantidadeComprar)}
            </p>
          </div>

        </div>

        <div className="mt-4 flex items-center gap-2 text-sm">

          <Clock className="h-4 w-4 text-indigo-600" />

          <span className="font-medium">
            {status.titulo}
          </span>

        </div>

      </div>

    </Card>
  );
}