let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const activeList = document.getElementById('activeTasks');
    const completedList = document.getElementById('completedTasks');
    const completedCount = document.getElementById('completedCount');
    
    activeList.innerHTML = '';
    completedList.innerHTML = '';
    
    let count = 0;

    // Sắp xếp: Ưu tiên lên đầu, sau đó theo thứ tự thêm vào
    const sortedTasks = [...tasks].sort((a, b) => b.isPriority - a.isPriority);

    sortedTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.isPriority ? 'priority' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" ${task.isCompleted ? 'checked' : ''} onchange="toggleComplete(${task.id})">
            <span class="task-text ${task.isCompleted ? 'completed-text' : ''}">${task.text}</span>
            <button class="star-btn ${task.isPriority ? 'active' : ''}" onclick="togglePriority(${task.id})">★</button>
        `;

        if (task.isCompleted) {
            completedList.appendChild(li);
            count++;
        } else {
            activeList.appendChild(li);
        }
    });

    completedCount.innerText = count;
}

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (text) {
        tasks.push({ id: Date.now(), text: text, isCompleted: false, isPriority: false });
        input.value = '';
        saveTasks();
        renderTasks();
    }
}

function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.isCompleted = !task.isCompleted;
        saveTasks();
        renderTasks();
    }
}

function togglePriority(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.isPriority = !task.isPriority;
        saveTasks();
        renderTasks();
    }
}

// Chạy lần đầu khi mở app
renderTasks();

// --- Logic Thông báo định kỳ (8h, 9h, 10h...) ---
if ("Notification" in window) {
    Notification.requestPermission();
}

setInterval(() => {
    const now = new Date();
    // Báo vào đúng phút 00 của các giờ từ 8h đến 22h
    if (now.getMinutes() === 0 && now.getSeconds() === 0 && now.getHours() >= 8 && now.getHours() <= 22) {
        if (Notification.permission === "granted") {
            new Notification("Review Công Việc", {
                body: "Chạm để xem checklist công việc trong ngày của bạn.",
                icon: "icon-192.png" // Thay bằng icon nếu có
            });
        }
    }
}, 1000); // Kiểm tra mỗi giây