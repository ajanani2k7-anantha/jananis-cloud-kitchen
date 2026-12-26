import { useState } from "react";

function AddRecipe({ onAdd, onClose }) {
  const [form, setForm] = useState({
    name: "",
    category: "Breakfast & Tiffin",
    description: "",
    ingredients: "",
    instructions: "",
    cookingTime: "",
    servings: "2",
    cookingStyle: "No Onion / No Garlic",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAdd({
      ...form,
      id: Date.now(),
      ingredients: form.ingredients.split("\n").filter(Boolean),
      instructions: form.instructions.split("\n").filter(Boolean),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="add-recipe-modal">
        <button type="button" onClick={onClose}>✕</button>
        <h2>Share Your Recipe ♡</h2>
        <p>Share your favourite traditional vegetarian recipe.</p>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Recipe name" value={form.name} onChange={handleChange} required />

          <select name="category" value={form.category} onChange={handleChange}>
            {[
              "Breakfast & Tiffin",
              "Traditional Meals",
              "Sambar & Rasam",
              "Kootu & Poriyal",
              "Variety Rice",
              "Sweets & Payasam",
              "Traditional Snacks",
              "Chutneys & Podi",
            ].map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>

          <textarea name="description" placeholder="Tell us about your recipe" value={form.description} onChange={handleChange} required />

          <textarea name="ingredients" placeholder={"Ingredients (one per line)\nRice - 1 cup\nSalt - as needed"} value={form.ingredients} onChange={handleChange} required />

          <textarea name="instructions" placeholder={"Cooking steps (one per line)\nWash the rice\nCook until soft"} value={form.instructions} onChange={handleChange} required />

          <input name="cookingTime" placeholder="Cooking time (e.g. 30 minutes)" value={form.cookingTime} onChange={handleChange} required />

          <input name="servings" type="number" min="1" placeholder="Servings" value={form.servings} onChange={handleChange} required />

          <select name="cookingStyle" value={form.cookingStyle} onChange={handleChange}>
            <option>No Onion / No Garlic</option>
            <option>Traditional Vegetarian</option>
          </select>

          <input name="image" placeholder="Recipe image URL (optional)" value={form.image} onChange={handleChange} />

          <button type="submit">Publish Recipe ♡</button>
        </form>
      </div>
    </div>
  );
}

export default AddRecipe;