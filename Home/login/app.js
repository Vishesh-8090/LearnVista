// Toggle password visibility
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);

  // Switch icon
  togglePassword.innerHTML =
    type === "password"
      ? '<i data-lucide="eye"></i>'
      : '<i data-lucide="eye-off"></i>';
  lucide.createIcons();
});

// Handle login submit
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  console.log("Login attempt:", { email, password });
});
