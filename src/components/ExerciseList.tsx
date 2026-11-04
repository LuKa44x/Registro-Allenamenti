import type { ExerciseListProps } from "../types";
import ExerciseItem from "./ExerciseItem.tsx";

function ExerciseList(props: ExerciseListProps) {
  return (
    <>
      {props.exerciseList.length === 0 ? (
        <p>Lista Vuota</p>
      ) : (
        props.exerciseList.map((e) => (
          <ExerciseItem
            key={e.id}
            item={e}
            removeToList={props.removeToList}
            exerciseCompleted={props.exerciseCompleted}
          ></ExerciseItem>
        ))
      )}
    </>
  );
}

export default ExerciseList;
