const menuButton = document.querySelector("#menu-btn");
const menuBar = document.querySelector("#menu-list");

menuButton.addEventListener("click", () => {
  menuBar.classList.add("active");
});
