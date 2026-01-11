import { supabase } from "./config.js";

// signUp
const signUp = document.getElementById("signup");

signUp.addEventListener("click", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Manual validation
  if (!name || !email || !password) {
    alert("Please fill in all fields (name, email, and password).");
    return;
  }
const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });

  if (error) {
    alert(error.message);
    console.error("Signup error:", error);
  } else {
    location.href = "../login.html";
  }
});
