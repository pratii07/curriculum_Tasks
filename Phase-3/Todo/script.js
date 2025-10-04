   const taskList = document.getElementById("taskList");
    const taskForm = document.getElementById("taskForm");

    taskForm.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent page reload
      addTask();
    });

    function addTask() {
      const input = document.getElementById("taskInput");
      const taskText = input.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");
      li.textContent = taskText;

      // Toggle done class on click
      li.addEventListener("click", () => {
        li.classList.toggle("done");
      });

      // Remove button
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "X";
      removeBtn.className = "remove";
      removeBtn.addEventListener("click", (event) => {
        event.stopPropagation(); // Prevent toggling done when removing
        li.remove();
      });

      li.appendChild(removeBtn);
      taskList.appendChild(li);

      input.value = ""; // Clear input
    }