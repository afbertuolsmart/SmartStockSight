let cache = {
    estoque: [],
    compras: [],
    consumo: [],
    vendas: [],
    op: []
};

export function getCache() {
    return cache;
}

export function setCache(novosDados) {
    cache = novosDados;
}