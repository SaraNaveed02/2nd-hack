import { supabase } from "./config.js";

const signIn = document.getElementById("signin");

signIn.addEventListener("click", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please fill in both email and password.");
    return;
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    alert("Invalid email or password. Please try again.");
    console.error(error.message);
  } else {
    location.href = "../home.html";
  }
});
