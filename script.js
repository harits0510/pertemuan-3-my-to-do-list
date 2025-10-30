document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const taskList = document.getElementById('task-list');
    const newTaskInput = document.getElementById('new-task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    
    const themeSelector = document.getElementById('theme-selector');
    const increaseFontBtn = document.getElementById('increase-font');
    const decreaseFontBtn = document.getElementById('decrease-font');
    const toggleDarkModeBtn = document.getElementById('toggle-dark-mode');
    const fontSelector = document.getElementById('font-selector');

    let currentFontSize = 16;
    const minFontSize = 10;
    const maxFontSize = 24;

    addTaskBtn.addEventListener('click', addTask);
    newTaskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    function addTask() {
        const taskText = newTaskInput.value.trim();
        if (taskText === "") return;

        const listItem = document.createElement('li');
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;

        const editBtn = document.createElement('button');
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener('click', () => {
            listItem.remove();
        });

        editBtn.addEventListener('click', () => {
            const currentText = taskSpan.textContent;
            const input = document.createElement('input');
            input.type = "text";
            input.value = currentText;
            input.className = "edit-input";

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const newText = input.value.trim();
                    if (newText !== "") {
                        taskSpan.textContent = newText;
                        listItem.replaceChild(taskSpan, input);
                    } else {
                        alert("Task cannot be empty!");
                    }
                }
            });

            listItem.replaceChild(input, taskSpan);
            input.focus();
        });

        listItem.appendChild(taskSpan);
        listItem.appendChild(editBtn);
        listItem.appendChild(deleteBtn);
        taskList.appendChild(listItem);
        newTaskInput.value = '';
    }

    themeSelector.addEventListener('change', (e) => {
        setTheme(e.target.value);
    });

    function setTheme(theme) {
        switch(theme) {
            case 'white':
                document.documentElement.style.setProperty('--bg-color', 'white');
                document.documentElement.style.setProperty('--text-color', 'black');
                document.documentElement.style.setProperty('--primary-color', '#4a90e2');
                break;
            case 'light-blue':
                document.documentElement.style.setProperty('--bg-color', '#e0f7fa');
                document.documentElement.style.setProperty('--text-color', '#004d40');
                document.documentElement.style.setProperty('--primary-color', '#00bcd4');
                break;
            case 'darkgrey':
                document.documentElement.style.setProperty('--bg-color', '#424242');
                document.documentElement.style.setProperty('--text-color', '#e0e0e0');
                document.documentElement.style.setProperty('--primary-color', '#757575');
                break;
        }
    }

    toggleDarkModeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
    });

    increaseFontBtn.addEventListener('click', () => {
        if (currentFontSize < maxFontSize) {
            currentFontSize += 2;
            document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    decreaseFontBtn.addEventListener('click', () => {
        if (currentFontSize > minFontSize) {
            currentFontSize -= 2;
            document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    fontSelector.addEventListener('change', (e) => {
        document.documentElement.style.setProperty('--font-family', e.target.value);
    });

    setTheme(themeSelector.value);
});