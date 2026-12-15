// Private build adapter to the pinned static declaration interpreter.
export function evaluateDeclarations(documents: { source: string; value: unknown }[]): {
  semantic: "passed-scoped" | "failed" | "unsupported";
  diagnostics: { code: string; source: string | null; path: string | null }[];
  truncated?: boolean;
};
