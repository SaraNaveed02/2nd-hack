import { supabase } from "./config.js";

const form = document.getElementById("blogForm");
const title = document.getElementById("title");
const des = document.getElementById("des");
const imageInput = document.getElementById("image");
const category = document.getElementById("category");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const file = imageInput.files[0];
  if (!file) {
    alert("Please select an image");
    return;
  }

  const fileName = `${Date.now()}-${file.name}`;

  const {data : uploadData , error : uploadError}=
  await supabase.storage
    .from("blog-images")
    .upload(fileName, file);
 

  if (uploadError) {
    console.error(uploadError);
    alert("Image upload failed");
    return;
  }

  const { data: urlData } = supabase.storage
  .from("blog-images")
  .getPublicUrl(fileName);
  const imageUrl = urlData.publicUrl;
  console.log("Database mein ye URL ja rahi hai:", imageUrl);
  const { data, error } = await supabase
    .from("blogData")   // ✅ correct table name
    .insert([
      {
        title: title.value,
      description: des.value,
      category: category.value,
      image: imageUrl,
      },
    ]);

  if (error) {
    console.error(error);
    alert("Failed to publish blog");
  } else {
    alert("Blog published successfully!");
    form.reset();
  }
});
