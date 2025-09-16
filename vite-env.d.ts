/// <reference types="vite/client" />

// aqui a gente fala pro TS que existe glob
interface ImportMeta {
  glob: (
    pattern: string,
    options?: { eager?: boolean }
  ) => Record<string, unknown>;
}
