import type { Modality, SortKey, StatusFilter, WorkoutType } from "./constants";

// Un esercizio salvato nella lista
export type ExerciseType = {
  id: string;
  name: string;
  workoutType: WorkoutType;
  series: number;
  modality: Modality;
  repetitions?: string;
  seconds?: string;
  completed: boolean;
};

// La bozza del form: un esercizio senza i campi che assegna App
export type ExerciseFormType = Omit<ExerciseType, "id" | "completed">;

export type ExerciseFiltersType = {
  query: string;
  workoutType: "all" | WorkoutType;
  status: StatusFilter;
};

export type SortState = {
  key: SortKey;
  direction: "asc" | "desc";
};

// Props: ogni componente ha il suo tipo, con solo quello che usa
export type ExerciseListProps = {
  exerciseList: ExerciseType[];
  removeFromList: (id: ExerciseType["id"]) => void;
  toggleCompleted: (id: ExerciseType["id"]) => void;
};

export type ExerciseItemProps = {
  item: ExerciseType;
  removeFromList: (id: ExerciseType["id"]) => void;
  toggleCompleted: (id: ExerciseType["id"]) => void;
};

export type ExerciseFormProps = {
  addToList: (exercise: ExerciseType) => void;
};

export type ExerciseToolbarProps = {
  filters: ExerciseFiltersType;
  sort: SortState;
  // Partial: il componente comunica solo i campi che cambiano
  onFiltersChange: (changes: Partial<ExerciseFiltersType>) => void;
  onSortChange: (changes: Partial<SortState>) => void;
};

export type SummaryProps = {
  total: number;
  completed: number;
  totalReps: number;
  totalHoldSeconds: number;
  countByGroup: Record<WorkoutType, number>;
};
