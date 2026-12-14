package com.lazu.planificador.service;

import com.lazu.planificador.model.Task;
import com.lazu.planificador.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<Task> findAll() {
        return taskRepository.findAllByOrderByIdAsc();
    }

    public Optional<Task> findById(Long id) {
        return taskRepository.findById(id);
    }

    public Task create(Task task) {
        normalize(task);
        validate(task, null);
        task.setId(null);
        task.setStatus("TODO");
        return taskRepository.save(task);
    }

    public Optional<Task> update(Long id, Task updatedData) {
        Optional<Task> existingOpt = taskRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return Optional.empty();
        }

        Task existing = existingOpt.get();
        normalize(updatedData);
        validate(updatedData, existing);

        existing.setName(updatedData.getName());
        existing.setDescription(updatedData.getDescription());
        existing.setDueDate(updatedData.getDueDate());
        existing.setAssignedTo(updatedData.getAssignedTo());

        return Optional.of(taskRepository.save(existing));
    }

    public Optional<Task> markAsDone(Long id) {
        Optional<Task> existingOpt = taskRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return Optional.empty();
        }

        Task task = existingOpt.get();
        task.setStatus("DONE");
        return Optional.of(taskRepository.save(task));
    }

    public boolean delete(Long id) {
        if (!taskRepository.existsById(id)) {
            return false;
        }
        taskRepository.deleteById(id);
        return true;
    }

    private void normalize(Task task) {
        task.setName(task.getName() == null ? "" : task.getName().trim());
        task.setDescription(task.getDescription() == null ? "" : task.getDescription().trim());
        task.setAssignedTo(task.getAssignedTo() == null ? "" : task.getAssignedTo().trim());
    }

    private void validate(Task task, Task existingTask) {
        if (task.getName().isEmpty()) {
            throw new IllegalArgumentException("name|El nombre de la tarea es obligatorio.");
        }
        if (task.getName().length() < 3) {
            throw new IllegalArgumentException("name|El nombre debe tener al menos 3 caracteres.");
        }
        if (task.getName().length() > 40) {
            throw new IllegalArgumentException("name|El nombre no puede pasar de 40 caracteres.");
        }

        boolean duplicateName = (existingTask == null)
                ? taskRepository.existsByNameIgnoreCase(task.getName())
                : taskRepository.existsByNameIgnoreCaseAndIdNot(task.getName(), existingTask.getId());
        if (duplicateName) {
            throw new IllegalArgumentException("name|Ya existe una tarea con ese nombre.");
        }

        if (task.getDescription().isEmpty()) {
            throw new IllegalArgumentException("description|La descripción es obligatoria.");
        }
        if (task.getDescription().length() < 5) {
            throw new IllegalArgumentException("description|La descripción debe tener al menos 5 caracteres.");
        }
        if (task.getDescription().length() > 200) {
            throw new IllegalArgumentException("description|La descripción no puede pasar de 200 caracteres.");
        }

        if (task.getDueDate() == null) {
            throw new IllegalArgumentException("date|Debes elegir una fecha límite.");
        }

        LocalDate today = LocalDate.now();
        boolean dateUnchanged = existingTask != null && task.getDueDate().equals(existingTask.getDueDate());
        if (task.getDueDate().isBefore(today) && !dateUnchanged) {
            throw new IllegalArgumentException("date|La fecha límite no puede ser anterior a hoy.");
        }
        if (task.getDueDate().getYear() > today.getYear() + 5) {
            throw new IllegalArgumentException("date|La fecha límite no puede ser más de 5 años en el futuro.");
        }

        if (task.getAssignedTo().length() > 30) {
            throw new IllegalArgumentException("assignee|El nombre de la persona no puede pasar de 30 caracteres.");
        }
    }
}
