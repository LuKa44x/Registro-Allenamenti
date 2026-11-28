import type { ExerciseListProps } from "../types";
import ExerciseItem from "./ExerciseItem";

function ExerciseList({
  exerciseList,
  removeFromList,
  toggleCompleted,
}: ExerciseListProps) {
  return (
    <div className="list-container">
      {exerciseList.map((exercise) => (
        <ExerciseItem
          key={exercise.id}
          item={exercise}
          removeFromList={removeFromList}
          toggleCompleted={toggleCompleted}
        />
      ))}
    </div>
  );
}

export default ExerciseList;
