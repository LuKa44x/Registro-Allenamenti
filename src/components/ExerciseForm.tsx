import { useState } from "react";
import type {
  ExerciseListProps,
  ExerciseFormType,
  ExerciseType,
} from "../types";
import { validation } from "../utils/validation";

//unione dei nomi delle chiavi
type ExerciseField = keyof ExerciseFormType;

const baseStats: ExerciseFormType = {
  name: "",
  workoutType: "pull",
  modality: "isometric",
  series: 3,
  seconds: "",
  repetitions: "",
};

function ExerciseForm({
  addToList,
}: Omit<
  ExerciseListProps,
  "removeFromList" | "toggleCompleted" | "exerciseList"
>) {
  const [exercise, setExercise] = useState<ExerciseFormType>(baseStats);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    clearError();

    //destructuring = e.target.name & e.target.value
    const { name, value } = e.target;

    switch (name as ExerciseField) {
      case "modality":
        setExercise((prev) => ({
          ...prev,
          modality: value as ExerciseFormType["modality"], //as perché modality ha dei tipi specifici
          seconds: "",
          repetitions: "",
        }));
        break;

      case "series":
        setExercise((prev) => ({
          ...prev,
          series: Number(value), //conversione perché series é l'unico type number
        }));
        break;

      case "workoutType":
        setExercise((prev) => ({
          ...prev,
          workoutType: value as ExerciseFormType["workoutType"], //as perché wrokoutType ha dei tipi specifici
        }));
        break;

      case "name":
      case "seconds":
      case "repetitions":
        setExercise((prev) => ({
          ...prev,
          [name]: value,
        }));
        break;
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validation(exercise);
    if (validationError) {
      setError(validationError);
      return;
    }
    const newExercise: ExerciseType = {
      ...exercise,
      id: crypto.randomUUID(),
      completed: false,
    };
    addToList(newExercise);
    clearError();
    setExercise(baseStats);
  };

  function clearError() {
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nome:
        <input
          type="text"
          name="name"
          value={exercise.name}
          onChange={handleChange}
        />
      </label>
      <label>
        Allenamento:
        <select
          name="workoutType"
          value={exercise.workoutType}
          onChange={handleChange}
        >
          <option value="pull">Pull</option>
          <option value="push">Push</option>
          <option value="power">Power</option>
          <option value="core">Core</option>
        </select>
      </label>
      <label>
        Serie:
        <input
          type="number"
          name="series"
          value={exercise.series}
          onChange={handleChange}
        />
      </label>
      <label>
        Modalitá:
        <select
          name="modality"
          value={exercise.modality}
          onChange={handleChange}
        >
          <option value="isometric">Isometria</option>
          <option value="dynamic">Dinamica</option>
        </select>
      </label>
      {exercise.modality === "isometric" ? (
        <label>
          Secondi:
          <input
            type="number"
            name="seconds"
            value={exercise.seconds}
            onChange={handleChange}
          />
        </label>
      ) : (
        <label>
          Ripetizioni:
          <input
            type="number"
            name="repetitions"
            value={exercise.repetitions}
            onChange={handleChange}
          />
        </label>
      )}

      <button type="submit">Invia</button>

      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export default ExerciseForm;
