import type { SummaryProps } from "../types";

function Summary(props: SummaryProps) {
  return (
    <div>
      <p>Totale esercizi: {props.totale}</p>
      <p>Volume totale: {props.volume}</p>
      <p>Completati: {props.completati}</p>
    </div>
  );
}

export default Summary;
