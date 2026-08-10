import express from "express";
import cors from "cors";
import XLSX from "xlsx";
import { google } from "googleapis";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getCache, setCache } from "./services/cacheService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());

const PORT = process.env.PORT || 3001;

const FOLDER_ID = "1RfHsLDd2YNI_Eh2J3oPR60N22MKsKwiX";

const FILES = [
    "Estoque.xlsx",
    "Compras.xlsx",
    "Consumo.xlsx",
    "Vendas.xlsx",
    "OP.xlsx",

    "ESTOQUEBR.xlsx",
    "VENDASBR.xlsx",
    "OPBR.xlsx",

    "ESTOQUEBASES.xlsx",
    "COMPRASBASES.xlsx",
    "CONSUMOBASES.xlsx",

    "ESTOQUETRANSFER.xlsx",
    "COMPRASTRANSFER.xlsx",
    "CONSUMOTRANSFER.xlsx",

    "EADI.xlsx",
    "PARAGUAI.xlsx"
];
let ultimaAtualizacao = null;
let proximaAtualizacao = null;
let tempoAtualizacao = 0;


async function criarDrive() {

    const localKey = path.join(__dirname, "google-service-account.json");
    const renderKey = "/etc/secrets/google-service-account.json";

    const keyFile = fs.existsSync(localKey)
        ? localKey
        : renderKey;

    console.log("Usando credenciais:", keyFile);

    const auth = new google.auth.GoogleAuth({
        keyFile,
        scopes: [
            "https://www.googleapis.com/auth/drive.readonly"
        ]
    });

    return google.drive({
        version: "v3",
        auth
    });

}

async function localizarArquivo(drive, nomeArquivo) {

    const resultado = await drive.files.list({

        q: `'${FOLDER_ID}' in parents and name='${nomeArquivo}' and trashed=false`,

        fields: "files(id,name)"

    });

    if (!resultado.data.files.length) {
        throw new Error(`Arquivo ${nomeArquivo} não encontrado.`);
    }

    return resultado.data.files[0].id;

}

async function baixarArquivo(drive, fileId) {

    const resposta = await drive.files.get(
        {
            fileId,
            alt: "media"
        },
        {
            responseType: "arraybuffer"
        }
    );

    return Buffer.from(resposta.data);

}

function lerWorkbook(buffer) {

    const workbook = XLSX.read(buffer, {
        type: "buffer"
    });

    const sheet = workbook.SheetNames[0];

    return XLSX.utils.sheet_to_json(
        workbook.Sheets[sheet],
        {
            defval: ""
        }
    );
}
async function carregarArquivos() {

    console.log("Conectando ao Google Drive...");

    const drive = await criarDrive();

    const resultado = {};

    await Promise.all(

        FILES.map(async (arquivo) => {

            try {

                console.log(`Lendo ${arquivo}...`);

                const fileId = await localizarArquivo(
                    drive,
                    arquivo
                );

                const buffer = await baixarArquivo(
                    drive,
                    fileId
                );

                const json = lerWorkbook(buffer);

if (arquivo === "Consumo.xlsx") {
    console.log("==================================");
    console.log("Primeiro registro:");
    console.dir(json[0], { depth: null });

    console.log("Cabeçalhos:");
    console.log(Object.keys(json[0]));
    console.log("==================================");
}
                if (arquivo === "Consumo.xlsx") {
    console.log("Primeira linha:");
    console.log(json[0]);

    console.log("Colunas:");
    console.log(Object.keys(json[0]));
}

                switch (arquivo) {

    case "Estoque.xlsx":
        resultado.estoque = json;
        break;

    case "Compras.xlsx":
        resultado.compras = json;
        break;

    case "Consumo.xlsx":
        resultado.consumo = json;
        break;

    case "Vendas.xlsx":
        resultado.vendas = json;
        break;

    case "OP.xlsx":
        resultado.op = json;
        break;

    case "ESTOQUEBR.xlsx":
    resultado.estoqueBR = json;
    break;

case "VENDASBR.xlsx":
    resultado.vendasBR = json;
    break;

case "OPBR.xlsx":
    resultado.opBR = json;
    break;

case "ESTOQUEBASES.xlsx":
    resultado.estoqueBases = json;
    break;

        case "COMPRASBASES.xlsx":
        resultado.comprasBases = json;
        break;

    case "CONSUMOBASES.xlsx":
        resultado.consumoBases = json;
        break;

        case "ESTOQUETRANSFER.xlsx":
    resultado.estoqueTransfer = json;
    break;

case "COMPRASTRANSFER.xlsx":
    resultado.comprasTransfer = json;
    break;

case "CONSUMOTRANSFER.xlsx":
    resultado.consumoTransfer = json;
    break;

    case "EADI.xlsx":
    resultado.EADI = json;
    break;

case "PARAGUAI.xlsx":
    resultado.PARAGUAI = json;
    break;
}


                console.log(`✓ ${arquivo} carregado (${json.length} registros)`);

            } catch (erro) {

                console.error(`Erro ao carregar ${arquivo}:`);

                console.error(erro.message);

            }

        })

    );

    setCache(resultado);

    console.log("Todos os arquivos disponíveis foram processados.");

}

async function atualizarDados() {

    const inicio = Date.now();

    try {

        await carregarArquivos();

        ultimaAtualizacao = new Date();

        proximaAtualizacao = new Date(
            Date.now() + 5 * 60 * 1000
        );

        tempoAtualizacao = Date.now() - inicio;

    } catch (erro) {

        console.error("Falha na atualização:");

        console.error(erro);

    }

}
app.get("/", (req, res) => {

    res.json({
        status: "online",
        arquivos: {
    estoque: getCache().estoque?.length || 0,
    compras: getCache().compras?.length || 0,
    consumo: getCache().consumo?.length || 0,
    vendas: getCache().vendas?.length || 0,
    op: getCache().op?.length || 0,

    estoqueBR: getCache().estoqueBR?.length || 0,
    vendasBR: getCache().vendasBR?.length || 0,
    opBR: getCache().opBR?.length || 0,
    estoqueBases: getCache().estoqueBases?.length || 0,
    comprasBases: getCache().comprasBases?.length || 0,
    consumoBases: getCache().consumoBases?.length || 0, 
    
estoqueTransfer: getCache().estoqueTransfer?.length || 0,
comprasTransfer: getCache().comprasTransfer?.length || 0,
consumoTransfer: getCache().consumoTransfer?.length || 0,

EADI: getCache().EADI?.length || 0,
PARAGUAI: getCache().PARAGUAI?.length || 0,
}
    });

});

app.get("/api/dados", (req, res) => {

    res.json(getCache());

});

app.get("/api/status", (req, res) => {

    const cache = getCache();

    res.json({
        status: "online",
        ultimaAtualizacao,
        proximaAtualizacao,
        tempoAtualizacao,

        arquivos: {
            estoque: cache.estoque?.length || 0,
            compras: cache.compras?.length || 0,
            consumo: cache.consumo?.length || 0,
            vendas: cache.vendas?.length || 0,
            op: cache.op?.length || 0,

            estoqueBR: cache.estoqueBR?.length || 0,
            vendasBR: cache.vendasBR?.length || 0,
            opBR: cache.opBR?.length || 0,

            estoqueBases: cache.estoqueBases?.length || 0,
            comprasBases: cache.comprasBases?.length || 0,
            consumoBases: cache.consumoBases?.length || 0,

            estoqueTransfer: cache.estoqueTransfer?.length || 0,
            comprasTransfer: cache.comprasTransfer?.length || 0,
            consumoTransfer: cache.consumoTransfer?.length || 0,

            EADI: cache.EADI?.length || 0,
            PARAGUAI: cache.PARAGUAI?.length || 0,
        }
    });

});

(async () => {

    console.log("--------------------------------");
    console.log("SmartStockSight Backend");
    console.log("--------------------------------");

    await atualizarDados();

    app.listen(PORT, () => {

        console.log("");
        console.log(`Servidor iniciado na porta ${PORT}`);
        console.log(`http://localhost:${PORT}`);
        console.log("");

    });

setInterval(async () => {

    console.log("");
    console.log("Atualizando cache...");
    console.log("");

    await atualizarDados();

}, 5 * 60 * 1000);

})();