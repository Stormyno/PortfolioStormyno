export default function TaskItem({ task, onDelete, onToggle }) {
  return (
    <div className="flex items-center justify-between border p-2 rounded-md mb-2">
      <span
        className={`flex-1 ${task.done ? "line-through text-slate-400" : ""}`}
        onClick={() => onToggle(task.id)}
      >
        {task.text}
      </span>
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500 hover:text-red-700"
      >
        Supprimer
      </button>
    </div>
  )
}
