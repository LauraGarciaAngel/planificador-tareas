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

  // Devuelve la fecha de hoy como texto "AAAA-MM-DD" (el mismo formato del input date)
  getTodayString() {
    var today = new Date();
    var year = today.getFullYear();
    var month = String(today.getMonth() + 1).padStart(2, "0"); // los meses empiezan en 0
    var day = String(today.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  // Revisa que el texto sea una fecha real (rechaza por ejemplo 2026-02-31)
  isRealDate(dateText) {
    var parts = dateText.split("-");
    var year = Number(parts[0]);
    var month = Number(parts[1]);
    var day = Number(parts[2]);
    var date = new Date(year, month - 1, day);
    // Si la fecha no existe, JavaScript la "corrige" y los números ya no coinciden
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  }

  // Revisa todos los datos de una tarea.
  // Devuelve null si todo está bien, o { field, message } con el primer error.
  // editingId: id de la tarea que se está editando (o null si es nueva)
  validateTask(name, description, dueDate, assignedTo, editingId) {
    var todayString = this.getTodayString();

    // --- Nombre ---
    if (name === "") {
      return { field: "name", message: "El nombre de la tarea es obligatorio." };
    }
    if (name.length < 3) {
      return { field: "name", message: "El nombre debe tener al menos 3 caracteres." };
    }
    if (name.length > 40) {
      return { field: "name", message: "El nombre no puede pasar de 40 caracteres." };
    }
    // No permitimos dos tareas con el mismo nombre (sin importar mayúsculas)
    for (var i = 0; i < this.tasks.length; i++) {
      var otherTask = this.tasks[i];
      var isSameTask = otherTask.id === editingId;
      if (!isSameTask && otherTask.name.toLowerCase() === name.toLowerCase()) {
        return { field: "name", message: "Ya existe una tarea con ese nombre." };
      }
    }

    // --- Descripción ---
    if (description === "") {
      return { field: "description", message: "La descripción es obligatoria." };
    }
    if (description.length < 5) {
      return { field: "description", message: "La descripción debe tener al menos 5 caracteres." };
    }
    if (description.length > 200) {
      return { field: "description", message: "La descripción no puede pasar de 200 caracteres." };
    }

    // --- Fecha límite ---
    if (dueDate === "") {
      return { field: "date", message: "Debes elegir una fecha límite." };
    }
    if (!this.isRealDate(dueDate)) {
      return { field: "date", message: "La fecha no es válida." };
    }
    // Comparar textos "AAAA-MM-DD" funciona igual que comparar fechas
    if (dueDate < todayString) {
      // Excepción: al editar, si la fecha no se tocó, se permite aunque ya haya pasado
      var taskBeingEdited = this.getTaskById(editingId);
      var dateWasNotChanged = taskBeingEdited !== undefined && taskBeingEdited.dueDate === dueDate;
      if (!dateWasNotChanged) {
        return { field: "date", message: "La fecha límite no puede ser anterior a hoy." };
      }
    }
    var maxYear = Number(todayString.split("-")[0]) + 5;
    if (Number(dueDate.split("-")[0]) > maxYear) {
      return { field: "date", message: "La fecha límite no puede ser más de 5 años en el futuro." };
    }

    // --- Persona asignada (opcional) ---
    if (assignedTo.length > 30) {
      return { field: "assignee", message: "El nombre de la persona no puede pasar de 30 caracteres." };
    }

    return null; // todo correcto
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
