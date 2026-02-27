// Offline Routine Tracker - Using localStorage

const STORAGE_KEY = 'daily_routines';
const DATE_KEY = 'last_date';

let routines = [];

// Initialize app
function init() {
    checkDate();
    loadRoutines();
    updateDate();
    render();
}

// Check if it's a new day
function checkDate() {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem(DATE_KEY);
    
    if (lastDate !== today) {
        // New day - reset all completions
        routines.forEach(r => r.completed = false);
        localStorage.setItem(DATE_KEY, today);
        saveRoutines();
    }
}

// Update current date display
function updateDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', options);
}

// Load routines from localStorage
function loadRoutines() {
    const data = localStorage.getItem(STORAGE_KEY);
    routines = data ? JSON.parse(data) : getDefaultRoutines();
}

// Save routines to localStorage
function saveRoutines() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routines));
}

// Get default routines for first time
function getDefaultRoutines() {
    return [
        { id: 1, text: 'Morning Exercise', completed: false },
        { id: 2, text: 'Drink Water', completed: false },
        { id: 3, text: 'Read for 30 min', completed: false },
        { id: 4, text: 'Sleep by 10 PM', completed: false }
    ];
}

// Add new routine
function addRoutine() {
    const input = document.getElementById('routineInput');
    const text = input.value.trim();
    
    if (text) {
        routines.push({
            id: Date.now(),
            text: text,
            completed: false
        });
        saveRoutines();
        render();
        input.value = '';
    }
}

// Toggle routine completion
function toggleComplete(id) {
    const routine = routines.find(r => r.id === id);
    if (routine) {
        routine.completed = !routine.completed;
        saveRoutines();
        render();
    }
}

// Delete routine
function deleteRoutine(id) {
    routines = routines.filter(r => r.id !== id);
    saveRoutines();
    render();
}

// Reset all routines for the day
function resetDay() {
    if (confirm('Reset all routines for today?')) {
        routines.forEach(r => r.completed = false);
        saveRoutines();
        render();
    }
}

// Render routines to DOM
function render() {
    const list = document.getElementById('routineList');
    list.innerHTML = '';
    
    routines.forEach(routine => {
        const li = document.createElement('li');
        li.className = `routine-item ${routine.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="checkbox ${routine.completed ? 'checked' : ''}" onclick="toggleComplete(${routine.id})"></div>
            <span onclick="toggleComplete(${routine.id})">${routine.text}</span>
            <button class="delete-btn" onclick="deleteRoutine(${routine.id})">🗑️</button>
        `;
        list.appendChild(li);
    });
    
    // Update stats
    const completed = routines.filter(r => r.completed).length;
    document.getElementById('completedCount').textContent = completed;
    document.getElementById('totalCount').textContent = routines.length;
}

// Enter key to add routine
document.getElementById('routineInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addRoutine();
    }
});

// Initialize on load
init();
