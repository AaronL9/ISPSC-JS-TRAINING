const table = document.getElementById("myTable");
const btn = document.getElementById("action");

// table.rows[0].cells[0].style.backgroundColor = "red";

// const row = prompt("Enter row number: ");
// const cell = prompt("Enter cell number: ");

let lastClickedCell = null;
table.addEventListener("click", (event) => {
  console.log(event.target.tagName);

  if (event.target.tagName === "TD") {
    event.target.style.backgroundColor = "red";
  }

  if (lastClickedCell) {
    lastClickedCell.style.backgroundColor = "white";
  }

  lastClickedCell = event.target;
});
