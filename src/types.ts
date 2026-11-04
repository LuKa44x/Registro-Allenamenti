type WorkoutType = "push" | "pull" | "core" | "power";

// bug che gli esercizi statici sono contati come una ripetizione, magari contare a parte le isometrie
//type per ogni esercizio
export type ExerciseType = {
  id: string;
  name: string;
  workoutType: WorkoutType;
  series: number;
  repetitions?: number;
  seconds?: number;
  completed: boolean;
};

//type per la lista di esercizi
export type ExerciseListProps = {
  exerciseList: ExerciseType[];
  removeToList: (exercise: ExerciseType) => void;
  exerciseCompleted: (exercise: ExerciseType) => void;
};

//tipe per il gruppo ( esercizio + funzione di rimozione + funzione di completamento)
export type ExerciseItemProps = {
  item: ExerciseType;
  removeToList: (exercise: ExerciseType) => void;
  exerciseCompleted: (exercise: ExerciseType) => void;
};

//type per il summary
export type SummaryProps = {
  totale: number;
  volume: number;
  completati: number;
};
