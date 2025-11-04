let tasks = [
    { id: 1, description: "Estudiar JavaScript", completed: false },
    { id: 2, description: "Hacer ejercicio", completed: false },
    { id: 3, description: "Leer un libro", completed: false }
];

// Variables para los elementos del DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const tasksContainer = document.getElementById('tasksContainer');
const totalTasksElement = document.getElementById('totalTasks');
const completedTasksElement = document.getElementById('completedTasks');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function () {
    updateTaskList();
    updateSummary();

    addBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

// Función para agregar una nueva tarea
function addTask() {
    const taskDescription = taskInput.value.trim();

    if (taskDescription === '') {
        alert('Por favor, ingresa una descripción para la tarea');
        return;
    }

    const nextId = tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1;

    const newTask = {
        id: nextId, 
        description: taskDescription,
        completed: false
    };

    tasks.push(newTask);
    taskInput.value = '';
    updateTaskList();
    updateSummary();
}

// Función para actualizar la lista de tareas en el DOM
function updateTaskList() {
    tasksContainer.innerHTML = '';

    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';

        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = `${task.id} - ${task.description}`;

        if (task.completed) {
            taskText.classList.add('completed');
        }

        const taskActions = document.createElement('div');
        taskActions.className = 'task-actions';

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'toggle-btn';
        toggleBtn.textContent = task.completed ? 'Desmarcar' : 'Completar';
        toggleBtn.addEventListener('click', () => toggleTask(task.id));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        taskActions.appendChild(toggleBtn);
        taskActions.appendChild(deleteBtn);

        taskItem.appendChild(taskText);
        taskItem.appendChild(taskActions);

        tasksContainer.appendChild(taskItem);
    });
}

// Función para cambiar el estado de una tarea (completada/no completada)
function toggleTask(taskId) {
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex !== -1) {
        tasks[taskIndex].completed = !tasks[taskIndex].completed;

        updateTaskList();
        updateSummary();
    }
}

// Función para eliminar una tarea
function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);

    updateTaskList();
    updateSummary();
}

// Función para actualizar el resumen de tareas
function updateSummary() {
    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(task => task.completed).length;

    totalTasksElement.textContent = totalTasks;
    completedTasksElement.textContent = completedTasks;
}
