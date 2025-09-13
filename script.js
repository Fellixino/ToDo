const inputField = document.getElementById('taskInput');
const addButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// универсальная функция добавления задачи
function addTask() {
  const taskText = inputField.value.trim();

  if (taskText !== '') {
    const listItem = document.createElement('li');

    // текст задачи
    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;

    // кнопка удаления
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '❌';
    deleteButton.classList.add('delete-btn');

    // отметить задачу выполненной
    taskSpan.addEventListener('click', function () {
      listItem.classList.toggle('task-done');
    });

    // удалить задачу
    deleteButton.addEventListener('click', function () {
      listItem.remove();
    });

    listItem.appendChild(taskSpan);
    listItem.appendChild(deleteButton);
    taskList.appendChild(listItem);

    inputField.value = ''; // очистить поле
  }
}

// добавление через кнопку
addButton.addEventListener('click', addTask);

// добавление через Enter
inputField.addEventListener('keypress', function (event) {
  if (event.key === 'Enter') {
    addTask();
  }
});
