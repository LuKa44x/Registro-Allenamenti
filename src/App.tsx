import { useState } from "react";
import "./App.css";
import ExerciseList from "./components/ExerciseList";
import Summary from "./components/Summary";
import ExerciseForm from "./components/ExerciseForm";
import type { ExerciseType, ExerciseFiltersType } from "./types";

const baseFiltersStats: ExerciseFiltersType = {
  query: "",
  workoutType: "all",
  status: "all",
};

function App() {
  const [filters, setFilters] = useState<ExerciseFiltersType>(baseFiltersStats);

  const [exerciseList, setExerciseList] = useState<ExerciseType[]>([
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
  ]);

  const visibleExercises = exerciseList.filter((exercise) => {
    const matchesQuery = exercise.name
      .toLowerCase()
      .includes(filters.query.trim().toLowerCase());
    const matchesGroup =
      filters.workoutType === "all" ||
      exercise.workoutType === filters.workoutType;

    return matchesQuery && matchesGroup;
  });

  //aggiunge un esercizio
  function addToList(exercise: ExerciseType) {
    setExerciseList((prev) => [...prev, exercise]);
  }

  //rimuove un esercizio
  function removeFromList(id: ExerciseType["id"]) {
    setExerciseList((prev) =>
      prev.filter((item: ExerciseType) => item.id !== id),
    );
  }

  //aggiorna un esercizio come completato
  function toggleCompleted(id: ExerciseType["id"]) {
    setExerciseList((prev) =>
      prev.map((item: ExerciseType) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  //calcola il volume per il summary
  function calculateVolume(total: number, exercise: ExerciseType) {
    return (
      total +
      exercise.series *
        Number(
          exercise.modality === "isometric"
            ? (exercise.seconds ?? 1)
            : (exercise.repetitions ?? 1),
        )
    );
  }

  //calcola il numero totale di esercizi completati
  const completedExercises = exerciseList.filter(
    (exercise) => exercise.completed,
  ).length;

  return (
    <div>
      <ExerciseForm addToList={addToList}></ExerciseForm>
      <label>
        Ricerca:
        <input
          value={filters.query}
          onChange={(event) =>
            setFilters((prev) => ({ ...prev, query: event.target.value }))
          }
        />
      </label>
      <select
        aria-label="filtra per gruppo"
        value={filters.workoutType}
        onChange={(event) =>
          setFilters((prev) => ({
            ...prev,
            workoutType: event.target
              .value as ExerciseFiltersType["workoutType"],
          }))
        }
      >
        <option value="all">Tutti</option>
        <option value="push">Push</option>
        <option value="pull">Pull</option>
        <option value="core">Core</option>
        <option value="power">Power</option>
      </select>
      <Summary
        totale={exerciseList.length}
        volume={exerciseList.reduce(
          (total, exercise) => calculateVolume(total, exercise),
          0,
        )}
        completati={completedExercises}
      ></Summary>
      {exerciseList.length === 0 ? (
        <p>Lista Vuota</p>
      ) : visibleExercises.length === 0 ? (
        <>
          <p>Lista Filtrata Vuota</p>
          <button type="button" onClick={() => setFilters(baseFiltersStats)}>
            Azzera filtri
          </button>
        </>
      ) : (
        <div>
          <ExerciseList
            exerciseList={visibleExercises}
            removeFromList={removeFromList}
            toggleCompleted={toggleCompleted}
          ></ExerciseList>
        </div>
      )}
    </div>
  );
}

export default App;
