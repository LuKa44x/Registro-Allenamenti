import { WORKOUT_LABELS, WORKOUT_TYPES } from "../constants";
import type { SummaryProps } from "../types";

function Summary({
  total,
  completed,
  totalReps,
  totalHoldSeconds,
  countByGroup,
}: SummaryProps) {
  return (
    <section aria-label="Riepilogo">
      <p className="secondary-text">Totale esercizi: {total}</p>
      <p className="secondary-text">Completati: {completed}</p>
      <p className="secondary-text">Ripetizioni totali: {totalReps}</p>
      <p className="secondary-text">
        Tempo di tenuta totale: {totalHoldSeconds} s
      </p>
      <ul>
        {WORKOUT_TYPES.map((type) => (
          <li className="secondary-text" key={type}>
            {WORKOUT_LABELS[type]}: {countByGroup[type]}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Summary;
