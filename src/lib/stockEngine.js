export function getAvailableStock(
    estoque = [],
    codigoProduto,
    empresa = "TODAS"
) {

    const itens = estoque.filter(
        item => String(item.Produto) === String(codigoProduto)
    );

    if (empresa !== "TODAS") {

        return itens
            .filter(item => item["Sig.emp"] === empresa)
            .reduce(
                (total, item) =>
                    total + Number(item["Qtd.física"] || 0),
                0
            );

    }

    return itens.reduce(
        (total, item) =>
            total + Number(item["Qtd.física"] || 0),
        0
    );

}   
import { getAvailableStock } from "@/lib/stockEngine";