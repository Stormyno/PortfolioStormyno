import TaskItem from "./Taskitem"

export default function TaskList({ tasks, onDelete, onToggle }) {
  return (
    <div>
      {tasks.length === 0 && (
        <p className="text-center text-slate-500">Aucune tâche</p>
      )}
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
