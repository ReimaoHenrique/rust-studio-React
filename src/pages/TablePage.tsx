import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { DataTable } from "@/components/DataTable";
import { getColumnsForTable, DataShape } from "@/lib/columns";

// importa todos os JSONs da pasta tables
const modules = import.meta.glob("../tables/*.json", { eager: true });

type AnyJson = Record<string, any>;

// normaliza os dados para pegar array certo
const normalizeTables = () => {
  const out: Record<string, any[]> = {};
  for (const path in modules) {
    const fileName = path.split("/").pop()?.replace(".json", "")!.toLowerCase();
    const raw = (modules[path] as any).default ?? modules[path];

    const dataArray = Array.isArray(raw)
      ? raw
      : raw[fileName] || raw[fileName + "s"] || raw[Object.keys(raw)[0]] || [];

    out[fileName] = dataArray;
  }
  return out;
};

const allTables = normalizeTables();

export default function TablePage() {
  const { name } = useParams<{ name: string }>();
  const tableKey = name?.toLowerCase() ?? "";
  const [data, setData] = useState<DataShape[]>([]);

  useEffect(() => {
    setData(allTables[tableKey] || []);
  }, [tableKey]);

  const columns = tableKey ? getColumnsForTable(tableKey) : [];

  return (
    <div className="p-6">
      <Button asChild variant="outline" className="mb-4">
        <Link to="/">&larr; Voltar para todas as tabelas</Link>
      </Button>

      <h1 className="text-2xl font-bold mb-4">
        Tabela: <span className="capitalize">{tableKey}</span>
      </h1>

      {!data.length ? (
        <p>Nenhum dado encontrado para a tabela "{tableKey}" 😢</p>
      ) : (
        <DataTable columns={columns} data={data} tableName={tableKey} />
      )}
    </div>
  );
}
