type WorkoutType = "push" | "pull" | "core" | "power";

//type per ogni esercizio
export type ExerciseType = {
  id: string;
  name: string;
  workoutType: WorkoutType;
  series: number;
  modality: "isometric" | "dynamic";
  repetitions?: string;
  seconds?: string;
  completed: boolean;
};

//type per la lista di esercizi
export type ExerciseListProps = {
  exerciseList: ExerciseType[];
  addToList: (exercise: ExerciseType) => void;
  removeFromList: (id: ExerciseType["id"]) => void;
  toggleCompleted: (id: ExerciseType["id"]) => void;
};

//tipe per il gruppo ( esercizio + funzione di rimozione + funzione di completamento)
export type ExerciseItemProps = {
  item: ExerciseType;
  removeFromList: (id: ExerciseType["id"]) => void;
  toggleCompleted: (id: ExerciseType["id"]) => void;
};

//type per il summary
export type SummaryProps = {
  totale: number;
  volume: number;
  completati: number;
};

//type per il form
export type ExerciseFormType = Omit<ExerciseType, "id" | "completed">;

export type ExerciseFiltersType = {
  query: string;
  workoutType: "all" | WorkoutType;
  status: "all" | "pending" | "completed";
};
