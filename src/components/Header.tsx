import { ThemeToggle } from "./ThemeToggle";

export default function Header() {
  return (
    <>
      {/* Theme Toggle */}
      <div className="flex justify-end mb-8">
        <ThemeToggle />
      </div>
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">
          Rust Studio
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Sistema de gerenciamento de tabelas dinâmicas com interface moderna
        </p>
      </div>
    </>
  );
}
