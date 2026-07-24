import express from "express";
import cors from "cors";
import chokidar from "chokidar";
import XLSX from "xlsx";
import path from "path";

const app = express();

app.use(cors());

const pasta = "C:/Users/impre/OneDrive/Área de Trabalho/Dashboard STK";

let dados = {};

function lerArquivo(nome) {
    const arquivo = path.join(pasta, nome);

    try {
        const workbook = XLSX.readFile(arquivo);
        const sheet = workbook.SheetNames[0];

        dados[nome] = XLSX.utils.sheet_to_json(
            workbook.Sheets[sheet],
            { defval: "" }
        );

        console.log(`${nome} atualizado.`);
    } catch (e) {
        console.error(e.message);
    }
}

const arquivos = [
    "Vendas.xlsx",
    "Compras.xlsx",
    "Consumo.xlsx",
    "Estoque.xlsx",
    "OP.xlsx"
];

arquivos.forEach(a => {
    lerArquivo(a);

    chokidar.watch(path.join(pasta, a), {
        ignoreInitial: true
    }).on("change", () => {
        console.log(`${a} alterado.`);
        lerArquivo(a);
    });
});

app.get("/api/dados", (req, res) => {
    res.json(dados);
});

app.listen(3001, () => {
    console.log("Servidor rodando em http://localhost:3001");
});