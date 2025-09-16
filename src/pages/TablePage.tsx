import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import DynamicTable from "@/components/DynamicTable";

// importa todos os JSONs da pasta tables
const modules = import.meta.glob("../tables/*.json", { eager: true });


// normaliza os dados para pegar array certo
const normalizeTables = () => {
  const out: Record<string, any[]> = {};
  for (const path in modules) {
    const fileName = path.split("/").pop()?.replace(".json", "")?.toLowerCase();
    if (!fileName) continue;
    
    const raw = (modules[path] as any).default ?? modules[path];

    const firstKey = Object.keys(raw)[0];
    const dataArray = Array.isArray(raw)
      ? raw
      : raw[fileName] || raw[fileName + "s"] || (firstKey ? raw[firstKey] : []) || [];

    out[fileName] = dataArray;
  }
  return out;
};

const allTables = normalizeTables();

// Função para gerar título mais amigável
const getTableTitle = (tableKey: string): string => {
  const titleMap: Record<string, string> = {
    admin: "Administradores",
    user: "Usuários",
    users: "Usuários",
    posts: "Posts",
    products: "Produtos",
    qualquercoisa: "Qualquer Coisa"
  };
  
  return titleMap[tableKey] || tableKey.charAt(0).toUpperCase() + tableKey.slice(1);
};

export default function TablePage() {
  const { name } = useParams<{ name: string }>();
  const tableKey = name?.toLowerCase() ?? "";
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    setData(allTables[tableKey] || []);
  }, [tableKey]);

  const tableTitle = getTableTitle(tableKey);

  return (
    <div className="p-6">
      <Button asChild variant="outline" className="mb-4">
        <Link to="/">&larr; Voltar para todas as tabelas</Link>
      </Button>

      <h1 className="text-2xl font-bold mb-4">
        Tabela: <span>{tableTitle}</span>
      </h1>

      <DynamicTable data={data} tableName={tableKey} />
    </div>
  );
}
