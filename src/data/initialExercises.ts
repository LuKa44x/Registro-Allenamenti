import type { ExerciseType } from "../types";

// Id fissi: sono dati di partenza scritti nel codice, non servono id casuali
export const initialExercises: ExerciseType[] = [
  {
    id: "1",
    name: "planche push",
    workoutType: "push",
    series: 3,
    modality: "dynamic",
    repetitions: "3",
    completed: false,
  },
  {
    id: "2",
    name: "front lever",
    workoutType: "pull",
    series: 3,
    modality: "isometric",
    seconds: "5",
    completed: false,
  },
  {
    id: "3",
    name: "plank",
    workoutType: "core",
    series: 3,
    modality: "isometric",
    seconds: "20",
    completed: false,
  },
  {
    id: "4",
    name: "pull up",
    workoutType: "power",
    series: 3,
    modality: "dynamic",
    repetitions: "5",
    completed: false,
  },
];
