const API = "http://localhost:3000";

const form = document.getElementById("form");
const list = document.getElementById("list");

/* LOAD DATA */
async function load() {
  const res = await fetch(API + "/items");
  const data = await res.json();

  list.innerHTML = "";

  data.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>
        ${item.exercise} | ${item.weight}kg | ${item.reps} reps | ${item.date}
      </span>
      <span>
        <button onclick="edit(${item.id})">Edit</button>
        <button onclick="del(${item.id})">Delete</button>
      </span>
    `;

    list.appendChild(li);
  });
}

/* CREATE */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  await fetch(API + "/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      exercise: exercise.value,
      weight: weight.value,
      reps: reps.value,
      date: date.value
    })
  });

  form.reset();
  load();
});

/* DELETE */
async function del(id) {
  await fetch(`${API}/items/${id}`, { method: "DELETE" });
  load();
}

/* UPDATE */
async function edit(id) {
  const exercise = prompt("New exercise");
  const weight = prompt("New weight");
  const reps = prompt("New reps");
  const date = prompt("New date");

  await fetch(`${API}/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ exercise, weight, reps, date })
  });

  load();
}

load();