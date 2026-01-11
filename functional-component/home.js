// logout.js
import { supabase } from "./config.js";
// logout function
const logoutBtn = document.getElementById("logout");

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error logging out:", error.message);
      alert("Logout failed: " + error.message);
    } else {
      console.log("User logged out successfully");
      window.location.href = "../index.html";
    }
  });
} else {
  console.warn("Logout button with id 'logout' not found on this page.");
}

// home.js
const blogContainer = document.getElementById("blog-container");
const { data, error } = await supabase
  .from("blogData")
  .select("title, description, category, image");

console.log(data);

data.forEach((items, index) => {
  const imageUrl = items.image;
  const blogPost = document.createElement("div");
  blogPost.classList.add("post");
  blogPost.innerHTML = `
  
      <div class="post-content">
        <h3 class="post-title">${items.title}</h3>          
        <p class="post-description">${items.description}</p>
        <span class="post-category">${items.category}</span>
<img src="${imageUrl}" 
           alt="Blog Image" 
           class="post-image" 
           onerror="this.onerror=null; this.src='https://placehold.co/400x250?text=No+Image+Found'"/>      `;
  blogContainer.appendChild(blogPost);
});
