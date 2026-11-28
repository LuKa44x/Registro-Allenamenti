import { useState } from "react";
import "./App.css";
import ExerciseForm from "./components/ExerciseForm";
import ExerciseList from "./components/ExerciseList";
import ExerciseToolbar from "./components/ExerciseToolbar";
import Summary from "./components/Summary";
import { initialExercises } from "./data/initialExercises";
import type { ExerciseFiltersType, ExerciseType, SortState } from "./types";
import {
  countByGroup,
  filterExercises,
  sortExercises,
  totalHoldSeconds,
  totalReps,
} from "./utils/exercise";

const initialFilters: ExerciseFiltersType = {
  query: "",
  workoutType: "all",
  status: "all",
};

const initialSort: SortState = { key: "added", direction: "asc" };

function App() {
  // Stato: solo ciò che cambia e non si può ricavare da altro
  const [exerciseList, setExerciseList] =
    useState<ExerciseType[]>(initialExercises);
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState(initialSort);

  // Dati derivati: si calcolano a ogni render, non sono stati.
  // Nessun useMemo: su poche decine di elementi costa meno ricalcolare che memorizzare.
  // Si aggiunge solo dopo aver misurato un problema vero.
  const visibleExercises = sortExercises(
    filterExercises(exerciseList, filters),
    sort,
  );
  const completed = exerciseList.filter(
    (exercise) => exercise.completed,
  ).length;

  function addToList(exercise: ExerciseType) {
    setExerciseList((prev) => [...prev, exercise]);
  }

  function removeFromList(id: ExerciseType["id"]) {
    setExerciseList((prev) => prev.filter((item) => item.id !== id));
  }

  function toggleCompleted(id: ExerciseType["id"]) {
    setExerciseList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }

  function updateFilters(changes: Partial<ExerciseFiltersType>) {
    setFilters((prev) => ({ ...prev, ...changes }));
  }

  function updateSort(changes: Partial<SortState>) {
    setSort((prev) => ({ ...prev, ...changes }));
  }

  return (
    <main>
      <h1>Registro allenamenti</h1>

      {exerciseList.length === 0 ? (
        <p className="secondary-text" role="status">
          Nessun esercizio: aggiungine uno con il modulo.
        </p>
      ) : visibleExercises.length === 0 ? (
        <>
          <p className="secondary-text" role="status">
            Nessun risultato con questi filtri.
          </p>
          <button
            className="btn filter-btn"
            type="button"
            onClick={() => setFilters(initialFilters)}
          >
            Azzera filtri
          </button>
        </>
      ) : (
        <ExerciseList
          exerciseList={visibleExercises}
          removeFromList={removeFromList}
          toggleCompleted={toggleCompleted}
        />
      )}

      <ExerciseToolbar
        filters={filters}
        sort={sort}
        onFiltersChange={updateFilters}
        onSortChange={updateSort}
      />

      <Summary
        total={exerciseList.length}
        completed={completed}
        totalReps={totalReps(exerciseList)}
        totalHoldSeconds={totalHoldSeconds(exerciseList)}
        countByGroup={countByGroup(exerciseList)}
      />
      <ExerciseForm addToList={addToList} />
    </main>
  );
}

export default App;
