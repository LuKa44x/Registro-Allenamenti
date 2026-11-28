import type { SortKey, WorkoutType } from "../constants";
import type { ExerciseFiltersType, ExerciseType, SortState } from "../types";

// Funzioni pure: stessi dati in ingresso, stesso risultato. Non toccano lo stato.

export function filterExercises(
  list: ExerciseType[],
  filters: ExerciseFiltersType,
): ExerciseType[] {
  const query = filters.query.trim().toLowerCase();

  return list.filter((exercise) => {
    const matchesQuery = exercise.name.toLowerCase().includes(query);
    const matchesGroup =
      filters.workoutType === "all" ||
      exercise.workoutType === filters.workoutType;
    const matchesStatus =
      filters.status === "all" ||
      (filters.status === "completed" ? exercise.completed : !exercise.completed);

    return matchesQuery && matchesGroup && matchesStatus;
  });
}

// Un comparatore restituisce un numero: negativo se a va prima, positivo se va dopo, 0 se pari.
const COMPARATORS: Record<
  SortKey,
  (a: ExerciseType, b: ExerciseType) => number
> = {
  added: () => 0, // sort è stabile: 0 lascia l'ordine di inserimento
  name: (a, b) => a.name.localeCompare(b.name, "it"),
  series: (a, b) => a.series - b.series,
};

export function sortExercises(
  list: ExerciseType[],
  { key, direction }: SortState,
): ExerciseType[] {
  // sort() modifica l'array su cui lavora: si ordina una copia, mai lo stato
  const sorted = [...list].sort(COMPARATORS[key]);
  return direction === "desc" ? sorted.reverse() : sorted;
}

export function countByGroup(
  list: ExerciseType[],
): Record<WorkoutType, number> {
  return list.reduce<Record<WorkoutType, number>>(
    (acc, exercise) => ({
      ...acc,
      [exercise.workoutType]: acc[exercise.workoutType] + 1,
    }),
    { push: 0, pull: 0, core: 0, power: 0 },
  );
}

// Ripetizioni e secondi sono unità diverse: si sommano separatamente
export function totalReps(list: ExerciseType[]): number {
  return list
    .filter((exercise) => exercise.modality === "dynamic")
    .reduce(
      (total, exercise) =>
        total + exercise.series * Number(exercise.repetitions ?? 0),
      0,
    );
}

export function totalHoldSeconds(list: ExerciseType[]): number {
  return list
    .filter((exercise) => exercise.modality === "isometric")
    .reduce(
      (total, exercise) =>
        total + exercise.series * Number(exercise.seconds ?? 0),
      0,
    );
}
