import React, { useState, useEffect, useMemo } from 'react';
import {
  loadAllData,
  aggregateData,
  aggregateBases,
  aggregateTransfer,
  getSummary
} from '@/lib/dashboardData';
import { FilterBar } from '@/components/dashboard/FilterBar';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { FamilyCard } from '@/components/dashboard/FamilyCard';
import ColorAnalysisPanel from "@/components/dashboard/ColorAnalysisPanel";
import { Loader2 } from 'lucide-react';
import SystemStatus from "@/components/system/SystemStatus";
import { GroupCard } from "@/components/dashboard/GroupCard";
import logo from "../assets/smart-group.png";
import KpiDetail from "@/components/dashboard/KpiDetail";
import { Card } from "@/components/ui/card";
import { Folder } from "lucide-react";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sigFilter, setSigFilter] = useState('');
  const [origemFilter, setOrigemFilter] = useState('');
  const [search, setSearch] = useState('')
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedKpi, setSelectedKpi] = useState(null);


  useEffect(() => {
    loadAllData()
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { console.error(e); setError(e); setLoading(false); });
  }, []);

useEffect(() => {
    const atualizar = async () => {
        try {
            const d = await loadAllData();
            setData(d);
        } catch (e) {
            console.error(e);
        }
    };

    const id = setInterval(atualizar, 5 * 60 * 1000);

    return () => clearInterval(id);
}, []);

  const families = useMemo(() => {
    if (!data) return [];
    return aggregateData(data, sigFilter, origemFilter);
  }, [data, sigFilter, origemFilter]);

  const bases = useMemo(() => {
  if (!data) return [];
  return aggregateBases(data);
}, [data]);

const transfer = useMemo(() => {
  if (!data) return [];
  return aggregateTransfer(data);
}, [data]);

  const summary = useMemo(() => {
    if (!data) return null;
    return getSummary(data, sigFilter, origemFilter);
  }, [data, sigFilter, origemFilter]);

const filtered = useMemo(() => {
  if (!search) return families;

  const s = search.toLowerCase();

  return families
    .map(group => ({
      ...group,
      familias: group.familias.filter(f =>
        f.familia.toLowerCase().includes(s)
      )
    }))
    .filter(group => group.familias.length > 0);

}, [families, search]);

  const [selectedFamily, setSelectedFamily] = useState(null);
  console.log("selectedFamily:", selectedFamily);

  const handleSelectColor = (familia, origem, cor) => {
    setSelectedColor({ familia, origem, cor });
  };

const allFamilies = [
  ...families.flatMap(g => g.familias),
  ...bases.flatMap(g => g.familias),
  ...transfer.flatMap(g => g.familias),
];

const selectedFam = selectedFamily
  ? allFamilies.find(
      f =>
        f.familia === selectedFamily.familia &&
        f.origem === selectedFamily.origem
    )
  : null;
  const selectedCor =
  selectedFam?.cores.find(c => c.cor === selectedColor?.cor) ?? null;

  if (loading) {
    return (
  <div className="min-h-screen bg-slate-100 p-4 md:p-6">
    <div className="w-full max-w-[98vw] mx-auto p-6">

      <div className="mb-6 grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <h1 className="text-3xl font-bold">
            Dashboard de Compras, Estoque e Consumo
          </h1>

          <p className="text-sm text-muted-foreground mt-2">
            Análise consolidada por família e cor de produto
          </p>
        </div>

        <SystemStatus />
      </div>

      <FilterBar
        sigFilter={sigFilter}
        setSigFilter={setSigFilter}
        origemFilter={origemFilter}
        setOrigemFilter={setOrigemFilter}
        search={search}
        setSearch={setSearch}
      />

      {summary && (
        <div className="my-6">

<SummaryCards summary={summary} />
          <SummaryCards
    summary={summary}
    onCardClick={setSelectedKpi}
/>
        </div>
      )}

      <div className="grid grid-cols-12 gap-6">

        {/* LISTA */}

        <div className="col-span-4 space-y-4">

          <h1 className="text-4xl text-red-600 font-bold">
    TESTE DASHBOARD
</h1>

          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold">
              Famílias
            </h2>

            <span className="text-sm text-muted-foreground">
              {filtered.length}
            </span>
          </div>

          {filtered
  .filter(fam => {
    if (!selectedFam) return true;

    return (
      fam.familia === selectedFam.familia &&
      fam.origem === selectedFam.origem
    );
  })
  .map(fam => (

    <FamilyCard
  key={`${fam.familia}-${fam.origem}`}
  family={fam}
  forceExpanded={
  selectedFam &&
  fam.familia === selectedFam.familia &&
  fam.origem === selectedFam.origem
}
  onOpenFamily={(family) => {

  console.log("CHEGOU NO DASHBOARD", family);

  setSelectedFamily(family);

  if (!family) {
    setSelectedColor(null);
  }

}}
  selectedCorName={selectedColor?.cor}
  onSelectColor={handleSelectColor}
/>

))}

        </div>

        {/* PAINEL */}

        <div className="col-span-8">

          {selectedCor ? (

            <ColorAnalysisPanel
              familia={selectedFam.familia}
              cor={selectedCor}
              onBack={() => setSelectedColor(null)}
            />

          ) : (

            <div className="rounded-2xl border bg-white h-[900px] flex items-center justify-center text-slate-400">

              Selecione uma cor para visualizar a análise.

            </div>

          )}

        </div>

      </div>

    </div>
  </div>
);
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-sm text-destructive">Erro ao carregar dados. Tente novamente.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
<div
  className="
    w-full
    max-w-[1500px]
    mx-auto
    p-6
"
>
        <div className="mb-6 grid grid-cols-1 xl:grid-cols-3 gap-4">

    <div className="xl:col-span-2">

        <div className="flex items-center gap-5">
  <img
  src={logo}
  alt="Smart Group"
  className="h-20 w-auto"
/>

  <div>
    <h1 className="text-4xl font-bold">
      Análise Integrada de Suprimentos
    </h1>

    <p className="text-muted-foreground">
      Análise consolidada por família
    </p>
  </div>
</div>

        <p className="text-sm text-muted-foreground mt-2">
            
        </p>

    </div>

    <SystemStatus />

</div>

        <FilterBar
          sigFilter={sigFilter}
          setSigFilter={setSigFilter}
          origemFilter={origemFilter}
          setOrigemFilter={setOrigemFilter}
          search={search}
          setSearch={setSearch}
        />

        {summary && (
  <div className="mb-6">
    <div className="rounded-3xl bg-gradient-to-b from-slate-100/60 to-slate-50 p-4">
      <SummaryCards
  summary={summary}
  onCardClick={(kpi) =>
    setSelectedKpi((atual) => (atual === kpi ? null : kpi))
  }
/>
    </div>

    <KpiDetail
      type={selectedKpi}
      families={filtered}
    />
  </div>
)}

        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Famílias de Produtos</h2>
          <span className="text-sm text-muted-foreground">{filtered.length} famílias</span>
        </div>

        {selectedFam ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">

    <div className="lg:col-span-1 flex">
        <div className="w-full">
            <FamilyCard
    family={selectedFam}
    forceExpanded
    onOpenFamily={setSelectedFamily}
    selectedCorName={selectedColor?.cor}
    onSelectColor={handleSelectColor}
/>
        </div>
    </div>

    <div className="lg:col-span-2 flex">
    <div className="w-full flex flex-col justify-between">

        {selectedCor ? (

            <ColorAnalysisPanel
                familia={selectedFam.familia}
                cor={selectedCor}
                produtos={selectedCor.itens || []}
                onBack={() => setSelectedColor(null)}
            />

        ) : (

            <div className="rounded-2xl border bg-white h-full min-h-[700px] flex items-center justify-center text-slate-400">
                Selecione uma cor da tabela para visualizar a análise.
            </div>

        )}

    </div>
</div>

</div>
        ) : (
          <>
            {filtered.map(group => (

    <GroupCard
        key={group.grupo}
        group={group}
        onSelectColor={handleSelectColor}
        onOpenFamily={setSelectedFamily}
        selectedFamily={selectedFamily}
    />

))}

<Card className="mb-8">

  <div className="flex items-center gap-3 p-5 border-b bg-slate-50">
    <Folder className="text-blue-600" />
    <div>
      <h2 className="text-xl font-semibold">SMART</h2>
    </div>
  </div>

  <div className="p-4 space-y-6">

    {/* BASES */}
    {bases.map(group => (
  <GroupCard
    key={`bases-${group.grupo}`}
    group={group}
    onSelectColor={handleSelectColor}
    selectedFamily={selectedFamily}
    onOpenFamily={setSelectedFamily}
  />
))}

    {/* TRANSFER SMART */}
    {transfer.map(group => (
  <GroupCard
    key={`transfer-${group.grupo}`}
    group={group}
    onSelectColor={handleSelectColor}
    selectedFamily={selectedFamily}
    onOpenFamily={setSelectedFamily}
  />
))}

  </div>

</Card>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                Nenhuma família encontrada com os filtros selecionados.
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}