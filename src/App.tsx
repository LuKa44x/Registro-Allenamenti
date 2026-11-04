import { useState } from "react";
import "./App.css";
import type { ExerciseType } from "./types";
import ExerciseList from "./components/ExerciseList";
import Summary from "./components/Summary";

// gli id cosí vengono generati ad ogni render peró react li scarta, quindi non é un problema
// ma potrei risolvere uscendo lo state dalla funzione App
// o mettendo momentaneamente degli id statici, prossimo commit vedo la miglior soluzione
function App() {
  const [exerciseList, setExerciseList] = useState<ExerciseType[]>([
    {
      id: crypto.randomUUID(),
      name: "planche",
      workoutType: "push",
      series: 3,
      repetitions: 3,
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      name: "front lever",
      workoutType: "pull",
      series: 3,
      seconds: 5,
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      name: "plank",
      workoutType: "core",
      series: 3,
      seconds: 20,
      completed: false,
    },
    {
      id: crypto.randomUUID(),
      name: "pull up",
      workoutType: "power",
      series: 3,
      repetitions: 5,
      completed: false,
    },
  ]);

  //aggiunge un esercizio
  function addToList(exercise: ExerciseType) {
    setExerciseList([...exerciseList, exercise]);
  }

  //rimuove un esercizio
  function removeToList(exercise: ExerciseType) {
    setExerciseList(
      exerciseList.filter((item: ExerciseType) => item.id !== exercise.id),
    );
  }

  //aggiorna un esercizio come completato
  function exerciseCompleted(exercise: ExerciseType) {
    setExerciseList(
      exerciseList.map((item: ExerciseType) =>
        item.id === exercise.id
          ? { ...item, completed: !item.completed }
          : item,
      ),
    );
  }

  //calcola il volume per il summary
  function calculateVolume(total: number, exercise: ExerciseType) {
    return total + exercise.series * (exercise.repetitions ?? 1);
  }

  //calcola il numero totale di esercizi completati
  function calculateCompletedExercise() {
    let total = 0;
    exerciseList.filter((e) => e.completed && (total += 1));
    return total;
  }

  return (
    <div>
      <ExerciseList
        exerciseList={exerciseList}
        removeToList={removeToList}
        exerciseCompleted={exerciseCompleted}
      ></ExerciseList>
      <Summary
        totale={exerciseList.length}
        volume={exerciseList.reduce(
          (total, exercise) => calculateVolume(total, exercise),
          0,
        )}
        completati={calculateCompletedExercise()}
      ></Summary>
      <button
        onClick={() =>
          addToList({
            id: crypto.randomUUID(),
            name: "push up",
            workoutType: "push",
            series: 3,
            repetitions: 15,
            completed: false,
          })
        }
      >
        Aggiungi Esempio
      </button>
    </div>
  );
}

export default App;
