import TodoItem from "./Todoitem";
import { useState } from "react";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");
  const [editandoId, setEditandoId] = useState(null); // Estado para saber si estamos editando

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        { id: Date.now(), text: input.trim(), completed: false },
      ]);
      setInput("");
    }
  };

  const iniciarEdicion = (tarea) => {
    setEditandoId(tarea.id);
    setInput(tarea.text);
  };

  const tareaEditada = () => {
    if (input.trim()) {
      setTareas(
        tareas.map((tarea) =>
          tarea.id === editandoId
            ? { ...tarea, text: input.trim() }
            : tarea
        )
      );
      setInput("");
      setEditandoId(null);
    }
  };

  const toggleCompleted = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completed: !tarea.completed }
          : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
    if (editandoId === id) {
      setInput("");
      setEditandoId(null);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-2 rounded shadow">
      <h1 className="text-3xl font-bold mb-5 text-center">LISTA DE TAREAS</h1>
      <div className="flex gap-3 mb-5">
        <input
          className="flex-1 p-2 border rounded"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Añadir tarea"
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={editandoId ? tareaEditada : agregarTarea}
        >
          {editandoId ? "Guardar Cambios" : "Añadir Tarea"}
        </button>
      </div>

      <div className="space-y-2">
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleCompleted={toggleCompleted}
            eliminarTarea={eliminarTarea}
            iniciarEdicion={iniciarEdicion} // Nueva prop
          />
        ))}
      </div>
    </div>
  );
}