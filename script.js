//  Elements
const timeDisplay = document.getElementById('time');
const playBtn = document.getElementById('play-btn');
const resetBtn = document.getElementById('reset-btn');
const playIconImg = document.getElementById('play-img');


const navToTodo = document.getElementById('nav-to-todo');
const navToPomodoro = document.getElementById('nav-to-pomodoro');


const pomodoroScreen = document.getElementById('pomodoro-screen');
const todoScreen = document.getElementById('todo-screen');
const mainHeader = document.getElementById('main-header');

// timer values
let timerInterval;
let timeLeft = 25 * 60; 
let isRunning = false;

//  Navigation Logic
navToTodo.addEventListener('click', () => switchTo('todo'));
navToPomodoro.addEventListener('click', () => switchTo('pomodoro'));

function switchTo(mode) {
    if (mode === 'todo') {
        pomodoroScreen.classList.remove('active');
        pomodoroScreen.classList.add('hidden');
        
        todoScreen.classList.remove('hidden');
        setTimeout(() => todoScreen.classList.add('active'), 10);

        navToTodo.classList.add('hidden');
        navToPomodoro.classList.remove('hidden');

        mainHeader.classList.add('hidden');

    } else {
        todoScreen.classList.remove('active');
        todoScreen.classList.add('hidden');
        
        pomodoroScreen.classList.remove('hidden');
        setTimeout(() => pomodoroScreen.classList.add('active'), 10);

        navToPomodoro.classList.add('hidden');
        navToTodo.classList.remove('hidden');

        mainHeader.classList.remove('hidden');
    }
}


// Timer Logic
function updateDisplay() {
    const m = Math.floor(timeLeft / 60);
    const s = timeLeft % 60;
    timeDisplay.textContent = `${m}:${s.toString().padStart(2, '0')}`;
}

function toggleTimer() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        // Set to Play Icon
        playIconImg.src = 'img/icon-play.png';
    } else {
        isRunning = true;
        playIconImg.src = 'img/icon-play.png'; 
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                playIconImg.src = 'img/icon-play.png';
                alert("Time's up!");
            }
        }, 1000);
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    timeLeft = 25 * 60;
    updateDisplay();
    playIconImg.src = 'img/icon-play.png';
}

playBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

// To-Do Logic 
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Dropdown
const dropdown = document.getElementById('filter-dropdown');
const selectedHtml = document.getElementById('selected-filter');
const options = document.querySelectorAll('.dropdown-options li');
let filter = 'all'; 

dropdown.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
});

document.addEventListener('click', () => {
    dropdown.classList.remove('open');
});

options.forEach(opt => {
    opt.addEventListener('click', () => {
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        selectedHtml.innerText = opt.innerText;
        filter = opt.getAttribute('data-value');
        renderTodos();
    });
});

let tasks = [];

function renderTodos() {
    todoList.innerHTML = '';
    const filtered = tasks.filter(t => {
        if (filter === 'completed') return t.completed;
        if (filter === 'incomplete') return !t.completed;
        return true;
    });

    filtered.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        
        const span = document.createElement('span');
        span.className = 'task-text';
        span.innerText = task.text;

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const check = document.createElement('div');
        check.className = 'circle-check';
        // Note: Checkbox uses background-image in CSS now
        check.onclick = () => {
            task.completed = !task.completed;
            renderTodos();
        };

        const del = document.createElement('img');
        del.src = 'img/icon-delete-task.png';
        del.className = 'delete-icon';
        del.onclick = (e) => {
            e.stopPropagation();
            tasks = tasks.filter(t => t.id !== task.id);
            renderTodos();
        };

        actions.appendChild(check);
        actions.appendChild(del);

        li.appendChild(span);
        li.appendChild(actions);
        todoList.appendChild(li);
    });
}

addBtn.addEventListener('click', () => {
    const val = todoInput.value.trim();
    if (val) {
        tasks.push({ id: Date.now(), text: val, completed: false });
        todoInput.value = '';
        renderTodos();
    }
});

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBtn.click();
});


updateDisplay();
