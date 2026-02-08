var form = document.querySelector('form');

form.addEventListener('submit', submitTodo);

function submitTodo(event) {
   event.preventDefault();
  var input = document.querySelector('input');
  var value = input.value.trim();
  if (value === '') {
    return;
  }
  var list = document.getElementById('todo-list');
  var newTodo = document.createElement('li');
  var todoButton = document.createElement('button');
  todoButton.textContent = value;
  todoButton.addEventListener('click', function () {
    if (this.style.textDecoration.includes('line-through')) {
      newTodo.remove();
    } else {
      this.style.textDecoration = 'line-through';
    }
  });
  newTodo.appendChild(todoButton);
  list.appendChild(newTodo);
  form.reset();
}