import { PLANNING_CONFIG } from "../config/planningConfig";

export function calculatePlanning(item, consumos = []) {

    const config =
        PLANNING_CONFIG[item.origem || "Importado"];

    const consumoMedio =
        calculateAverageConsumption(consumos);

    return {

        origem: item.origem || "Importado",

        consumoMedio,

        estoqueDisponivel: 0,

        coberturaMeses: 0,

        estoqueMinimo: config.estoqueMinimoMeses,

        leadTime: config.leadTimeDias,

        quantidadeComprar: 0,

        status: "OK"

    };

}
function calculateAverageConsumption(consumos) {

    if (!consumos.length) return 0;

    const total = consumos.reduce(
        (sum, valor) => sum + Number(valor),
        0
    );

    return total / consumos.length;

}