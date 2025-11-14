const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        
        <div class="actions">
            <!-- ✔ Mark Complete Icon -->
            <button class="icon-btn complete-icon material-symbols-rounded">check_circle</button>

            <!-- ❌ Delete Icon -->
            <button class="icon-btn delete-icon material-symbols-rounded">cancel</button>
        </div>
    `;

    taskList.appendChild(li);
    taskInput.value = "";

    const textElement = li.querySelector(".task-text");
    const completeBtn = li.querySelector(".complete-icon");
    const deleteBtn = li.querySelector(".delete-icon");

    // ✔ Toggle complete
    completeBtn.addEventListener("click", () => {
        textElement.classList.toggle("completed");
    });

    // ❌ Delete task
    deleteBtn.addEventListener("click", () => {
        li.style.animation = "fadeOut 0.4s ease forwards";
        setTimeout(() => li.remove(), 350);
    });
});

// Animation for delete
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeOut {
    to {
        transform: translateX(-20px);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);
