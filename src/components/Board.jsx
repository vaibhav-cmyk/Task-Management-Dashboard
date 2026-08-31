import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { useBoard, STATUSES } from "../context/BoardContext";
import Column from "./Column";
import ProgressChart from "./ProgressChart";
import Button from "./Button";
import NewTaskModal from "./NewTaskModal";

export default function Board() {
  const { activeBoard, tasks, loading, error, moveTask } = useBoard();
  const [showNewTask, setShowNewTask] = useState(false);

  function handleDragEnd(result) {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }
    moveTask(draggableId, destination.droppableId);
  }

  if (!activeBoard) {
    return <p className="board-empty">Loading boards…</p>;
  }

  return (
    <main className="board-main">
      <header className="board-header">
        <div>
          <h1>{activeBoard.name}</h1>
          <p className="board-subtitle">
            {tasks.length} task{tasks.length === 1 ? "" : "s"} on this board
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowNewTask(true)}>
          + Add task
        </Button>
      </header>

      {error && <div className="banner banner-error">{error}</div>}

      <section className="board-top">
        <ProgressChart tasks={tasks} />
      </section>

      {loading ? (
        <p className="board-empty">Loading tasks…</p>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="columns">
            {STATUSES.map((status) => (
              <Column
                key={status.id}
                status={status}
                tasks={tasks.filter((t) => t.status === status.id)}
              />
            ))}
          </div>
        </DragDropContext>
      )}

      {showNewTask && (
        <NewTaskModal onClose={() => setShowNewTask(false)} />
      )}
    </main>
  );
}
