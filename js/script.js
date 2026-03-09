let todoList = [];
let addBtn = document.getElementById("addTodoBtn");
let todoListContainer = document.getElementById("todoListContainer");

addBtn.addEventListener('click', function (e) {
    e.preventDefault();
    let todoInput = document.getElementById('todoInput').value;
    if (todoInput.trim() !== '') {
        todoList.push({
            text: todoInput,
            completed: false
        });
        renderTodoList();
        document.getElementById('todoInput').value = '';
    }
});

todoListContainer.addEventListener("click", function(e){

    const deleteBtn = e.target.closest(".delete-btn");
    const checkbox = e.target.closest("input[type='checkbox']");
    if(deleteBtn){

        let index = deleteBtn.dataset.index;

        todoList.splice(index,1);

        renderTodoList();

    }

    if(checkbox){
        let index = checkbox.dataset.index;
        todoList[index].completed = !todoList[index].completed;
        renderTodoList();
    }

});

function renderTodoList() {
    let todoListContainer = document.getElementById('todoListContainer');
    todoListContainer.innerHTML = '';
    todoList.length === 0 ? todoListContainer.innerHTML = `<li class="todo-item"><div class="todo-left"><span>Task list is empty. Create new task</span></div></li>` : null;
    todoList.forEach(function (todo, index) {
        todoListContainer.innerHTML += `
            <li class="todo-item">
                <div class="todo-left">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''} data-index="${index}">
                    <span class="${todo.completed ? 'todo-done' : ''}">${todo.text}</span>
                </div>
                <button class="delete-btn" title="Delete" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
            </li>
        `;
    });
}