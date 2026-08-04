import { PLANNING_CONFIG } from "../config/planningConfig";

export function calculatePlanning(item) {

    const config =
        PLANNING_CONFIG[item.origem] ??
        PLANNING_CONFIG.Importado;

    const consumo3Meses = Number(item.consumo_3m || 0);
    const vendas3Meses = Number(item.vendas_3m || 0);

    const demanda3Meses =
        consumo3Meses +
        vendas3Meses;

    const demandaMensal =
  demanda3Meses / (item.meses || 3);

    const estoque =
        Number(item.estoque || 0);

    const compras =
        Number(item.compras || 0);

    const op =
        Number(item.op || 0);

    const estoqueDisponivel =
        estoque +
        compras +
        op;

    if (demandaMensal <= 0) {

        return {

            consumo3Meses,

            vendas3Meses,

            demanda3Meses,

            demandaMensal: 0,

            estoqueDisponivel,

            coberturaMeses: 999,

            coberturaDias: 999,

            estoqueMinimo: 0,

            quantidadeComprar: 0,

            comprarEmDias: 0,

            leadTime: config.leadTimeDias,

            status: "SEM DEMANDA"

        };
    }

    const coberturaMeses =
        estoqueDisponivel / demandaMensal;

    const coberturaDias =
        coberturaMeses * 30;

    const estoqueMinimo =
        demandaMensal *
        config.estoqueMinimoMeses;

    const quantidadeComprar =
        Math.max(
            0,
            Math.ceil(
                estoqueMinimo -
                estoqueDisponivel
            )
        );

    const comprarEmDias =
        Math.max(
            0,
            Math.floor(
                coberturaDias -
                config.leadTimeDias
            )
        );

    let status = "OK";

    if (item.origem === "Importado") {

        if (coberturaMeses < 3)
            status = "CRÍTICO";

        else if (coberturaMeses < 6)
            status = "COMPRAR";

    } else {

        if (coberturaMeses < 0.5)
            status = "CRÍTICO";

        else if (coberturaMeses < 1)
            status = "COMPRAR";
    }

    return {

        consumo3Meses,

        vendas3Meses,

        demanda3Meses,

        demandaMensal,

        estoqueDisponivel,

        coberturaMeses,

        coberturaDias,

        estoqueMinimo,

        quantidadeComprar,

        comprarEmDias,

        leadTime: config.leadTimeDias,

        status

    };
}