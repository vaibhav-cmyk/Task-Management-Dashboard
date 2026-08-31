import { useState } from "react";
import Modal from "./Modal";
import FormInput from "./FormInput";
import Dropdown from "./Dropdown";
import Button from "./Button";
import { useBoard } from "../context/BoardContext";

const PRIORITY_OPTIONS = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export default function NewTaskModal({ onClose }) {
  const { addTask } = useBoard();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title: title.trim(), description: description.trim(), priority, dueDate });
    onClose();
  }

  return (
    <Modal title="Add a task" onClose={onClose}>
      <form className="task-form" onSubmit={handleSubmit}>
        <FormInput
          id="task-title"
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Write release notes"
          required
        />
        <FormInput
          id="task-description"
          label="Description"
          as="textarea"
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add any useful context"
        />
        <div className="form-row">
          <Dropdown
            id="task-priority"
            label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            options={PRIORITY_OPTIONS}
          />
          <FormInput
            id="task-due"
            label="Due date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <div className="form-actions">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            Add task
          </Button>
        </div>
      </form>
    </Modal>
  );
}
