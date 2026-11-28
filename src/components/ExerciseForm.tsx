import { useState } from "react";
import {
  MODALITIES,
  MODALITY_LABELS,
  WORKOUT_LABELS,
  WORKOUT_TYPES,
} from "../constants";
import type {
  ExerciseFormProps,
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

function ExerciseForm({ addToList }: ExerciseFormProps) {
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
          modality: value as ExerciseFormType["modality"], //as: il valore arriva dalle <option> costruite sotto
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
          workoutType: value as ExerciseFormType["workoutType"], //as: il valore arriva dalle <option> costruite sotto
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
    <form onSubmit={handleSubmit} noValidate>
      <label className="secondary-text">
        Nome:
        <input
          className="input"
          type="text"
          name="name"
          value={exercise.name}
          onChange={handleChange}
        />
      </label>
      <div className="custom-select">
        <label className="secondary-text">
          Allenamento:
          <select
            name="workoutType"
            value={exercise.workoutType}
            onChange={handleChange}
          >
            {WORKOUT_TYPES.map((type) => (
              <option key={type} value={type}>
                {WORKOUT_LABELS[type]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="secondary-text">
        Serie:
        <input
          className="input"
          type="number"
          name="series"
          value={exercise.series}
          onChange={handleChange}
        />
      </label>

      <div className="custom-select">
        <label className="secondary-text">
          Modalità:
          <select
            name="modality"
            value={exercise.modality}
            onChange={handleChange}
          >
            {MODALITIES.map((modality) => (
              <option key={modality} value={modality}>
                {MODALITY_LABELS[modality]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {exercise.modality === "isometric" ? (
        <div className="custom-select">
          <label className="secondary-text">
            Secondi:
            <input
              className="input"
              type="number"
              name="seconds"
              value={exercise.seconds}
              onChange={handleChange}
            />
          </label>
        </div>
      ) : (
        <div className="custom-select">
          <label className="secondary-text">
            Ripetizioni:
            <input
              type="number"
              name="repetitions"
              value={exercise.repetitions}
              onChange={handleChange}
            />
          </label>
        </div>
      )}

      <button className="btn" type="submit">
        Aggiungi
      </button>

      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export default ExerciseForm;
