import {
  SORT_KEYS,
  SORT_LABELS,
  STATUS_FILTERS,
  STATUS_LABELS,
  WORKOUT_LABELS,
  WORKOUT_TYPES,
} from "../constants";
import type {
  ExerciseFiltersType,
  ExerciseToolbarProps,
  SortState,
} from "../types";

// Componente controllato: non ha stato proprio, mostra ciò che riceve e avvisa il genitore.
function ExerciseToolbar({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
}: ExerciseToolbarProps) {
  return (
    <section className="search-container" aria-label="Filtri e ordinamento">
      <div className="growing-search">
        <label>
          Ricerca:
          <div className="input">
            <input
              placeholder="Cerca"
              type="search"
              value={filters.query}
              onChange={(e) => onFiltersChange({ query: e.target.value })}
            />
          </div>
        </label>
      </div>
      <div className="custom-select">
        <label>
          Tipo:
          <select
            value={filters.workoutType}
            onChange={(e) =>
              onFiltersChange({
                // as: i valori arrivano dalle <option> costruite qui sotto, quindi sono sempre validi
                workoutType: e.target
                  .value as ExerciseFiltersType["workoutType"],
              })
            }
          >
            <option value="all">Tutti</option>
            {WORKOUT_TYPES.map((type) => (
              <option key={type} value={type}>
                {WORKOUT_LABELS[type]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="custom-select">
        <label>
          Stato:
          <select
            value={filters.status}
            onChange={(e) =>
              // as: i valori arrivano dalle <option> costruite qui sotto
              onFiltersChange({
                status: e.target.value as ExerciseFiltersType["status"],
              })
            }
          >
            {STATUS_FILTERS.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="custom-select">
        <label>
          Ordina per:
          <select
            value={sort.key}
            onChange={(e) =>
              // as: i valori arrivano dalle <option> costruite qui sotto
              onSortChange({ key: e.target.value as SortState["key"] })
            }
          >
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {SORT_LABELS[key]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button
        className="btn"
        type="button"
        onClick={() =>
          onSortChange({ direction: sort.direction === "asc" ? "desc" : "asc" })
        }
      >
        {sort.direction === "asc" ? "Crescente" : "Decrescente"}
      </button>
    </section>
  );
}

export default ExerciseToolbar;
