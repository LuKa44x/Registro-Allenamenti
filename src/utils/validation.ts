import type { ExerciseFormType } from "../types";

export function validation(a: ExerciseFormType) {
  if (a.name.trim() === "" || a.name.length > 40) {
    return "Nome non valido";
  }
  if (a.series > 20 || a.series < 1 || !Number.isInteger(a.series)) {
    return "Serie non valide";
  }
  if (a.modality === "isometric") {
    const seconds = Number(a.seconds);
    if (seconds <= 0 || !Number.isInteger(seconds))
      return "Secondi deve essere un valore intero maggiore di 0";
  }
  if (a.modality === "dynamic") {
    const repetitions = Number(a.repetitions);
    if (repetitions <= 0 || !Number.isInteger(repetitions))
      return "Ripetizioni deve essere un valore intero maggiore di 0";
  }

  return "";
}
