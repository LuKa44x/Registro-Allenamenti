import type { ExerciseItemProps } from "../types";

function ExerciseItem(props: ExerciseItemProps) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="exercise-card">
        <div className="card-header">
          <p>{props.item.name}</p>
          <p>{props.item.workoutType}</p>
        </div>
        <div className="card-main">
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
            onChange={() => props.toggleCompleted(props.item.id)}
          />
        </div>
      </div>
      {/* rimuove l'esercizio collegato con l'id */}
      <button onClick={() => props.removeFromList(props.item.id)}>
        Delete
      </button>
    </div>
  );
}

export default ExerciseItem;
