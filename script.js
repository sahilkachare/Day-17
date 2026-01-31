const output = document.getElementById("output");

/* Fetch Todos */
function loadTodos() {
  output.innerHTML = "";
  fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json())
    .then(data => {
      data.slice(0, 10).forEach(todo => {
        output.innerHTML += `
          <div class="card">
            <p><b>Title:</b> ${todo.title}</p>
            <p><b>Completed:</b> ${todo.completed}</p>
          </div>
        `;
      });
    });
}

/* Fetch Comments */
function loadComments() {
  output.innerHTML = "";
  fetch("https://jsonplaceholder.typicode.com/comments")
    .then(res => res.json())
    .then(data => {
      data.slice(0, 10).forEach(comment => {
        output.innerHTML += `
          <div class="card">
            <p><b>Name:</b> ${comment.name}</p>
            <p><b>Email:</b> ${comment.email}</p>
            <p>${comment.body}</p>
          </div>
        `;
      });
    });
}

/* Fetch Users */
function loadUsers() {
  output.innerHTML = "";
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
      data.forEach(user => {
        output.innerHTML += `
          <div class="card">
            <p><b>Name:</b> ${user.name}</p>
            <p><b>Username:</b> ${user.username}</p>
            <p><b>Email:</b> ${user.email}</p>
          </div>
        `;
      });
    });
}
