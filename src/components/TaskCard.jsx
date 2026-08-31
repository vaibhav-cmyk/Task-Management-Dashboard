import { Draggable } from "@hello-pangea/dnd";
import { useBoard } from "../context/BoardContext";

const PRIORITY_LABEL = { high: "High", medium: "Medium", low: "Low" };

function formatDueDate(dueDate) {
  if (!dueDate) return null;
  const date = new Date(dueDate);
  const today = new Date();
  const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
  const label = date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
  if (diffDays < 0) return { label: `${label} (overdue)`, tone: "overdue" };
  if (diffDays <= 2) return { label: `${label} (soon)`, tone: "soon" };
  return { label, tone: "normal" };
}

export default function TaskCard({ task, index }) {
  const { removeTask } = useBoard();
  const due = formatDueDate(task.dueDate);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <article
          className={`task-card priority-${task.priority} ${
            snapshot.isDragging ? "is-dragging" : ""
          }`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <div className="task-card-top">
            <span className={`priority-tag priority-tag-${task.priority}`}>
              {PRIORITY_LABEL[task.priority] || "Medium"}
            </span>
            <button
              className="task-remove"
              onClick={() => removeTask(task.id)}
              aria-label={`Delete ${task.title}`}
            >
              &times;
            </button>
          </div>
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          {due && (
            <span className={`due-chip due-${due.tone}`}>{due.label}</span>
          )}
        </article>
      )}
    </Draggable>
  );
}
