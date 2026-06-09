import './style.css'

const taskInput = document.querySelector('#taskInput');
const addButton = document.querySelector('#addButton');
const taskList = document.querySelector('#taskList');

addButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();

    if (taskText !== '') {
        const li = document.createElement('li');
        li.style.marginBottom = '10px';
        li.style.display = 'flex';
        li.style.justifyContent = 'center';
        li.style.alignItems = 'center';

        const span = document.createElement('span');
        span.textContent = taskText;
        span.style.cursor = 'pointer';
        span.style.userSelect = 'none';


        span.addEventListener('click', () => {
            span.style.textDecoration = span.style.textDecoration === 'line-through' ? 'none' : 'line-through';
        });


        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Видалити';
        deleteButton.style.marginLeft = '10px';
        deleteButton.style.cursor = 'pointer';

        deleteButton.addEventListener('click', () => {
            taskList.removeChild(li);
        });


        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);

        taskInput.value = '';
    }
});