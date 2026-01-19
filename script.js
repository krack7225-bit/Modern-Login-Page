// Select the buttons and main container
const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

// When 'Sign Up' button inside the toggle is clicked
registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

// When 'Sign In' button inside the toggle is clicked
loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});
