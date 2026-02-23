// ── Existing types (keep your originals, these extend them) ──────────────────

export interface Column {
  name: string;
  type: string;
  nullable?: boolean;
  primaryKey?: boolean;
  foreignKey?: string;
  description?: string;
  isPrimaryKey?: boolean;
  constraints?: string;
  isForeignKey?: boolean;

}

export interface TableDefinition {
  name: string;
  schema?: string;
  description?: string;
  columns: Column[];
  rowCount?: number;
}

export interface Module {
  name: string;
  description?: string;
  tables: TableDefinition[];
  id: string; 
  icon?: string; 
}

// ── New types ─────────────────────────────────────────────────────────────────

export type TriggerEvent = "INSERT" | "UPDATE" | "DELETE" | "TRUNCATE";
export type TriggerTiming = "BEFORE" | "AFTER" | "INSTEAD OF";
export type TriggerOrientation = "ROW" | "STATEMENT";

export interface TriggerDefinition {
  name: string;
  table: string;
  schema?: string;
  timing: TriggerTiming;
  events: TriggerEvent[];
  orientation: TriggerOrientation;
  functionName: string;
  description?: string;
  enabled?: boolean;
}

export interface PackageProcedure {
  name: string;
  parameters?: string;
  returns?: string;
  description?: string;
}

export interface PackageDefinition {
  name: string;
  schema?: string;
  description?: string;
  language?: string; // e.g. "PL/pgSQL", "PL/SQL"
  procedures: PackageProcedure[];
}

export interface ViewColumn {
  name: string;
  type: string;
  sourceTable?: string;
  description?: string;
}

export interface ViewDefinition {
  name: string;
  schema?: string;
  description?: string;
  isMaterialized?: boolean;
  columns: ViewColumn[];
  dependsOn?: string[]; // table names
}