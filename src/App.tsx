import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Base";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setIpunt] = useState("");
  const [priority, setPriority] = useState<Priority>("Moyenne");

  const savedTodos = localStorage.getItem("todos");
  const initiaTodos = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initiaTodos);
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() == "") {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority,
    };

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    setIpunt("");
    console.log(newTodos);
  }

  let filteredTodo: Todo[] = [];

  if (filter === "Tous") {
    filteredTodo = todos;
  } else {
    filteredTodo = todos.filter((todo) => todo.priority === filter);
  }

  const UrgentCount = todos.filter((t) => t.priority === "Urgente").length;
  const MoyenneCount = todos.filter((t) => t.priority === "Moyenne").length;
  const BaseCount = todos.filter((t) => t.priority === "Base").length;
  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

  function toggleSelectTodos(id: number) {
    const newSelected = new Set(selectedTodos);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTodos(newSelected);
  }

  function finishSelected () {
    const newTodos = todos.filter((todos) => {
      if(selectedTodos.has(todos.id)){
        return false;
      }{
        return true;
      }
    } )

    setTodos(newTodos)
    setSelectedTodos(new Set())
  }

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <div className="flex gap-4">
          <input
            type="text"
            className="input w-full"
            value={input}
            placeholder="Ajouter une tache..."
            onChange={(e) => setIpunt(e.target.value)}
          />
          <select
            className=" select selsect-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Base">Base</option>
          </select>
          <button type="button" className="btn btn-primary" onClick={addTodo}>
            Ajouter
          </button>
        </div>
        <div className="space-y-2 flex-1 h-fit my-4">
          <div className="flex flex-wrap gap-4 justify-between m-4">
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                className={`btn bnt btn-soft ${filter === "Tous" ? "btn-primary" : ""
                  }`}
                onClick={() => setFilter("Tous")}
              >
                Tous({totalCount})
              </button>
              <button
                type="button"
                className={`btn bnt btn-soft ${filter === "Moyenne" ? "btn-primary" : ""
                  }`}
                onClick={() => setFilter("Moyenne")}
              >
                Moyenne({MoyenneCount})
              </button>
              <button
                type="button"
                className={`btn bnt btn-soft ${filter === "Base" ? "btn-primary" : ""
                  }`}
                onClick={() => setFilter("Base")}
              >
                Base({BaseCount})
              </button>
              <button
                type="button"
                className={`btn bnt btn-soft ${filter === "Urgente" ? "btn-primary" : ""
                  }`}
                onClick={() => setFilter("Urgente")}
              >
                Urgente({UrgentCount})
              </button>
            </div>
            <div className="">
              <button
              onClick={finishSelected}
                type="button"
                className="btn btn-primary"
                disabled={selectedTodos.size == 0}
              >
                Finir la sélection ({selectedTodos.size})
              </button>
            </div>
          </div>
          {filteredTodo.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filteredTodo.map((todo) => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    isSelected={selectedTodos.has(todo.id)}
                    onDelete={() => deleteTodo(todo.id)}
                    onToggleSelect={toggleSelectTodos}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center flex-col  items-center p-5  text-center h-60 ">
              <div>
                <Construction
                  strokeWidth={1}
                  className="w-40 h-40 text-primary"
                />
              </div>
              <p className="text-2xl text-gray-400">Votre liste est vide</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
