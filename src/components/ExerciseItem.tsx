import { WORKOUT_LABELS } from "../constants";
import type { ExerciseItemProps } from "../types";

function ExerciseItem({
  item,
  removeFromList,
  toggleCompleted,
}: ExerciseItemProps) {
  // La modalità decide cosa mostrare: niente controlli sul "valore truthy"
  const amount =
    item.modality === "dynamic"
      ? `${item.repetitions ?? 0} rip.`
      : `${item.seconds ?? 0} s`;

  return (
    <div className="exercise-block">
      <div className="exercise-card">
        <div className="card-header">
          <h3>{item.name}</h3>
        </div>
        <div className="card-type">
          <p>{WORKOUT_LABELS[item.workoutType]}</p>
        </div>
        <div className="card-series">
          <p>
            {item.series} serie × {amount}
          </p>
        </div>
        <div className="card-completed">
          <label>
            Completato:
            <input
              type="checkbox"
              aria-label={`${item.name} completato`}
              checked={item.completed}
              onChange={() => toggleCompleted(item.id)}
            />
          </label>
        </div>
      </div>
      <button
        className="delete-btn"
        type="button"
        onClick={() => removeFromList(item.id)}
      >
        Elimina
      </button>
    </div>
  );
}

export default ExerciseItem;
