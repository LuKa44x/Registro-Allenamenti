import { useState } from "react";
import "./App.css";
import type { ExerciseType } from "./types";
import ExerciseList from "./components/ExerciseList";
import Summary from "./components/Summary";
import ExerciseForm from "./components/ExerciseForm";

function App() {
  const [filters, setFilters] = useState({
    query: "",
    workoutType: "all",
    status: "all",
  });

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
    return exercise.name
      .toLowerCase()
      .includes(filters.query.trim().toLowerCase());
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
      <ExerciseList
        exerciseList={visibleExercises}
        removeFromList={removeFromList}
        toggleCompleted={toggleCompleted}
      ></ExerciseList>
      <Summary
        totale={exerciseList.length}
        volume={exerciseList.reduce(
          (total, exercise) => calculateVolume(total, exercise),
          0,
        )}
        completati={completedExercises}
      ></Summary>
      <label aria-label="Ricerca">
        Ricerca:
        <input
          value={filters.query}
          onChange={(event) =>
            setFilters((prev) => ({ ...prev, query: event.target.value }))
          }
        />
      </label>
      <ExerciseForm addToList={addToList}></ExerciseForm>
    </div>
  );
}

export default App;
