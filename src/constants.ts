// Fonte unica per i valori ammessi: da qui derivano i tipi, le <option> dei menu e le etichette.

export const WORKOUT_TYPES = ["push", "pull", "core", "power"] as const;
export type WorkoutType = (typeof WORKOUT_TYPES)[number];

export const MODALITIES = ["isometric", "dynamic"] as const;
export type Modality = (typeof MODALITIES)[number];

export const STATUS_FILTERS = ["all", "pending", "completed"] as const;
export type StatusFilter = (typeof STATUS_FILTERS)[number];

export const SORT_KEYS = ["added", "name", "series"] as const;
export type SortKey = (typeof SORT_KEYS)[number];

// Record obbliga ad avere un'etichetta per ogni valore: se aggiungi un valore a un array
// e dimentichi l'etichetta, TypeScript segnala l'errore finché non la scrivi.
export const WORKOUT_LABELS: Record<WorkoutType, string> = {
  push: "Push",
  pull: "Pull",
  core: "Core",
  power: "Power",
};

export const MODALITY_LABELS: Record<Modality, string> = {
  isometric: "Isometria",
  dynamic: "Dinamica",
};

export const STATUS_LABELS: Record<StatusFilter, string> = {
  all: "Tutti",
  pending: "Da fare",
  completed: "Completati",
};

export const SORT_LABELS: Record<SortKey, string> = {
  added: "Inserimento",
  name: "Nome",
  series: "Serie",
};
