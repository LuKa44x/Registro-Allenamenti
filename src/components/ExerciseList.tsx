import type { ExerciseListProps } from "../types";
import ExerciseItem from "./ExerciseItem.tsx";

function ExerciseList(props: Omit<ExerciseListProps, "addToList">) {
  return (
    <div className="container">
      {props.exerciseList.length === 0 ? (
        <p>Lista Vuota</p>
      ) : (
        props.exerciseList.map((e) => (
          <ExerciseItem
            key={e.id}
            item={e}
            removeFromList={props.removeFromList}
            toggleCompleted={props.toggleCompleted}
          ></ExerciseItem>
        ))
      )}
    </div>
  );
}

export default ExerciseList;
