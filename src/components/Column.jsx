import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";

export default function Column({ status, tasks }) {
  return (
    <div className="column">
      <div className="column-header">
        <h2>{status.label}</h2>
        <span className="column-count">{tasks.length}</span>
      </div>
      <Droppable droppableId={status.id}>
        {(provided, snapshot) => (
          <div
            className={`column-body ${
              snapshot.isDraggingOver ? "is-drag-over" : ""
            }`}
            ref={provided.innerRef}
            {...provided.droppableProps}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
            {tasks.length === 0 && (
              <p className="column-empty">Nothing here yet.</p>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
