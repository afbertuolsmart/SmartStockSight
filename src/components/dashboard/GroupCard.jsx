import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronRight, Folder } from "lucide-react";
import { FamilyCard } from "./FamilyCard";

export function GroupCard({
    group,
    onSelectColor,
    selectedFamily,
    onOpenFamily
}) 
{
    const [open, setOpen] = useState(false);

    return (
        <Card className="mb-8">

            <div
                className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50"
                onClick={() => setOpen(!open)}
            >

                <div className="flex items-center gap-3">

                    {open
                        ? <ChevronDown size={18}/>
                        : <ChevronRight size={18}/>
                    }

                    <Folder className="text-blue-600"/>

                    <div>

                        <h2 className="text-xl font-semibold">
                            {group.grupo}
                        </h2>

                        <p className="text-sm text-slate-500">
                            {group.familias.length} famílias
                        </p>

                    </div>

                </div>

            </div>

            {open && (

  group.grupo === "BASES SMART" ? (

    <Card className="m-4 border-blue-200">

      <div className="flex items-center gap-3 p-4 border-b bg-slate-50">
        <Folder className="text-blue-600" />
        <div>
          <h3 className="font-semibold text-lg">SMART</h3>
          <p className="text-sm text-slate-500">
            {group.familias.length} famílias de bases
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4">

        {group.familias
    .filter(fam => {

    if (!selectedFamily) return true;

    console.log("FAM:", fam.familia, fam.origem);
    console.log("SEL:", selectedFamily.familia, selectedFamily.origem);

    return (
        fam.familia === selectedFamily.familia &&
        fam.origem === selectedFamily.origem
    );

})
    .map(fam => (
          <FamilyCard
    key={fam.familia}
    family={fam}
    onSelectColor={onSelectColor}
    forceExpanded={
        selectedFamily &&
        selectedFamily.familia === fam.familia &&
        selectedFamily.origem === fam.origem
    }
    onOpenFamily={onOpenFamily}
/>
        ))}

      </div>

    </Card>

  ) : (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4">

      {group.familias
  .filter(fam => {

    if (!selectedFamily) return true;

    return (
      fam.familia === selectedFamily.familia &&
      fam.origem === selectedFamily.origem
    );

  })
  .map(fam => (
        <FamilyCard
    key={fam.familia}
    family={fam}
    onSelectColor={onSelectColor}
    forceExpanded={
        selectedFamily &&
        selectedFamily.familia === fam.familia &&
        selectedFamily.origem === fam.origem
    }
    onOpenFamily={onOpenFamily}
/>
      ))}

    </div>

  )

)}

        </Card>
    );

}