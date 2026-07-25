import { useEffect, useState } from "react";
import { RefreshCw, Database, CheckCircle } from "lucide-react";

const API =
  import.meta.env.VITE_API_URL || "https://smartstocksight-backend.onrender.com";
  
export default function SystemStatus() {

    const [status, setStatus] = useState(null);

    async function carregarStatus() {

        try {

            const response = await fetch(`${API}/api/status`);
            const json = await response.json();

            setStatus(json);

        } catch (e) {

            console.error(e);

        }

    }

    useEffect(() => {

        carregarStatus();

        const timer = setInterval(carregarStatus, 30000);

        return () => clearInterval(timer);

    }, []);

    if (!status) return null;

    return (

        <div className="bg-white rounded-xl shadow p-5 border w-full">

            <div className="flex justify-between items-center">

                <h2 className="font-semibold text-lg flex items-center gap-2">

                    <CheckCircle
                        size={20}
                        className="text-green-600"
                    />

                    Sistema Online

                </h2>

                <RefreshCw
                    size={18}
                    className="text-gray-500"
                />

            </div>

            <div className="mt-4 space-y-2 text-sm">

                <div className="flex justify-between">

                    <span>Última atualização</span>

                    <strong>

                        {new Date(
                            status.ultimaAtualizacao
                        ).toLocaleString("pt-BR")}

                    </strong>

                </div>

                <div className="flex justify-between">

                    <span>Próxima atualização</span>

                    <strong>

                        {new Date(
                            status.proximaAtualizacao
                        ).toLocaleTimeString("pt-BR")}

                    </strong>

                </div>

                <div className="flex justify-between">

                    <span>Tempo da sincronização</span>

                    <strong>

                        {(status.tempoAtualizacao / 1000).toFixed(2)} s

                    </strong>

                </div>

                <div className="flex justify-between">

                    <span>Arquivos carregados</span>

                    <strong>

                        <Database
                            size={15}
                            className="inline mr-1"
                        />

                        5 / 5

                    </strong>

                </div>

            </div>

        </div>

    );

}