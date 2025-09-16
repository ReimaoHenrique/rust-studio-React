import { Link } from "react-router-dom";

// importa todos os JSONs da pasta tables
const modules = import.meta.glob("../tables/*.json", { eager: true });

export default function TableList() {
  // extrai o nome dos arquivos
  const tableNames = Object.keys(modules).map((path) =>
    path.split("/").pop()?.replace(".json", "")
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Todas as Tabelas</h1>
      <ul className="list-disc pl-5">
        {tableNames.map((name) => (
          <li key={name}>
            <Link
              to={`/table/${name}`}
              className="text-blue-600 hover:underline"
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
