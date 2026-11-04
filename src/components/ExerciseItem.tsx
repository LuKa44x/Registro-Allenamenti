import type { ExerciseItemProps } from "../types";

function ExerciseItem(props: ExerciseItemProps) {
  return (
    <div>
      <p>{props.item.name}</p>
      <p>{props.item.workoutType}</p>
      <p>{props.item.series}</p>
      {props.item.repetitions ? (
        <p>{props.item.repetitions}</p>
      ) : (
        <p>{props.item.seconds}</p>
      )}

      <input
        type="checkbox"
        //cambia all onChange -> valore booleano
        checked={props.item.completed}
        //aggiorna la proprietá completed dell'esercizio
        onChange={() => props.exerciseCompleted(props.item)}
      />
      {/* rimuove l'esercizio collegato con l'id */}
      <button onClick={() => props.removeToList(props.item)}>Delete</button>
    </div>
  );
}

export default ExerciseItem;
