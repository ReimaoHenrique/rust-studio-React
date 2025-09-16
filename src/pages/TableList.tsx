import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// importa todos os JSONs da pasta tables
const modules = import.meta.glob("../tables/*.json", { eager: true });

export default function TableList() {
  // extrai o nome dos arquivos
  const tableNames = Object.keys(modules).map((path) =>
    path.split("/").pop()?.replace(".json", "")
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-6 py-12">
        <Header />

        {/* Tables Grid */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-slate-800 dark:text-slate-200 mb-8 text-center">
            Tabelas Disponíveis
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tableNames.map((name) => (
              <Link
                key={name}
                to={`/table/${name}`}
                className="group block p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-400"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors capitalize">
                      {name}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Visualizar tabela
                    </p>
                  </div>
                  <div className="text-orange-500 dark:text-orange-400 group-hover:text-orange-600 dark:group-hover:text-orange-300 transition-colors">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {tableNames.length === 0 && (
            <div className="text-center py-12">
              <div className="text-slate-400 dark:text-slate-500 mb-4">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <p className="text-slate-500 dark:text-slate-400">
                Nenhuma tabela encontrada
              </p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
                Adicione arquivos JSON na pasta{" "}
                <code className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded">
                  src/tables/
                </code>
              </p>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </div>
  );
}
