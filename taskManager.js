// Clase que guarda y maneja la lista de tareas (no toca el HTML)
class TaskManager {
  constructor(storageKey) {
    // Nombre con el que se guarda la lista en localStorage
    this.storageKey = storageKey || "lazuTasks";
    this.tasks = [];
    this.loadFromStorage(); // al crear el manager, leemos lo que ya estaba guardado
  }

  // Guarda la lista actual en localStorage (convertida a texto con JSON)
  saveToStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
  }

  // Lee la lista guardada; si no hay nada, empieza con una lista vacía
  loadFromStorage() {
    var savedTasks = localStorage.getItem(this.storageKey);
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    } else {
      this.tasks = [];
    }
  }

  // Crea un id nuevo: el id más grande que existe + 1
  createId() {
    var biggestId = 0;
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id > biggestId) {
        biggestId = this.tasks[i].id;
      }
    }
    return biggestId + 1;
  }

  // Busca una tarea por su id (devuelve undefined si no existe)
  getTaskById(id) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id === id) {
        return this.tasks[i];
      }
    }
    return undefined;
  }

  // Agrega una tarea nueva y la guarda
  addTask(name, description, dueDate, assignedTo) {
    var newTask = {
      id: this.createId(),
      name: name,
      description: description,
      dueDate: dueDate,
      status: "Pendiente",
      assignedTo: assignedTo || ""
    };
    this.tasks.push(newTask);
    this.saveToStorage();
    return newTask;
  }

  // Elimina una tarea por id y guarda. Devuelve true si la encontró
  deleteTask(id) {
    for (var i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id === id) {
        this.tasks.splice(i, 1); // quita 1 elemento en la posición i
        this.saveToStorage();
        return true;
      }
    }
    return false;
  }

  // Actualiza nombre, descripción y fecha de una tarea y guarda
  updateTask(id, name, description, dueDate, assignedTo) {
    var task = this.getTaskById(id);
    if (task === undefined) {
      return undefined;
    }
    task.name = name;
    task.description = description;
    task.dueDate = dueDate;
    task.assignedTo = assignedTo || "";
    this.saveToStorage();
    return task;
  }

  // Asigna la tarea a una persona y guarda
  assignTo(id, personName) {
    var task = this.getTaskById(id);
    if (task === undefined) {
      return undefined;
    }
    task.assignedTo = personName;
    this.saveToStorage();
    return task;
  }
}
