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
    "OP.xlsx"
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
    estoque: getCache().estoque.length,
    compras: getCache().compras.length,
    consumo: getCache().consumo.length,
    vendas: getCache().vendas.length,
    op: getCache().op.length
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

            estoque: cache.estoque.length,

            compras: cache.compras.length,

            consumo: cache.consumo.length,

            vendas: cache.vendas.length,

            op: cache.op.length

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