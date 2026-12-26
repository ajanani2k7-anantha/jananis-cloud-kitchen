
import { useState } from "react";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/recipes`;

function AddRecipe({ onAdd, onClose, editRecipe }) {
  const [form, setForm] = useState({
    name: editRecipe?.name || "",
    category: editRecipe?.category || "Breakfast & Tiffin",
    description: editRecipe?.description || "",
    ingredients: Array.isArray(editRecipe?.ingredients)
      ? editRecipe.ingredients.join("\n")
      : "",
    instructions: Array.isArray(editRecipe?.instructions)
      ? editRecipe.instructions.join("\n")
      : "",
    cookingTime: editRecipe?.cookingTime || "",
    servings: String(editRecipe?.servings || "2"),
    cookingStyle: editRecipe?.cookingStyle || "No Onion / No Garlic",
    image: editRecipe?.image || "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    const recipeData = {
      ...form,
      servings: Number(form.servings),
      ingredients: form.ingredients
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      instructions: form.instructions
        .split("\n")
        .map((step) => step.trim())
        .filter(Boolean),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
    };

    try {
      let response;

      if (editRecipe?._id) {
        response = await axios.put(
          `${API_URL}/${editRecipe._id}`,
          recipeData
        );
      } else {
        response = await axios.post(API_URL, recipeData);
      }

      if (response.data.success) {
        onAdd(response.data.recipe);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save recipe. Please check your backend."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="add-recipe-overlay">
      <div className="add-recipe-modal">
        <button
          type="button"
          className="close-form"
          onClick={onClose}
        >
          âœ•
        </button>

        <h2 className="add-recipe-heading">
          {editRecipe ? "Edit Your Recipe â™¡" : "Share Your Recipe â™¡"}
        </h2>

        <p>
          Share your favourite traditional South Indian vegetarian recipe.
        </p>

        <form
          className="add-recipe-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Recipe name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Breakfast & Tiffin</option>
            <option>Traditional Meals</option>
            <option>Sambar & Rasam</option>
            <option>Kootu & Poriyal</option>
            <option>Variety Rice</option>
            <option>Sweets & Payasam</option>
            <option>Traditional Snacks</option>
            <option>Chutneys & Podi</option>
          </select>

          <textarea
            name="description"
            placeholder="Tell us about your recipe"
            value={form.description}
            onChange={handleChange}
            required
          />

          <textarea
            name="ingredients"
            placeholder={"Ingredients (one per line)\nExample:\n1 cup rice\n1/2 cup dal"}
            value={form.ingredients}
            onChange={handleChange}
            required
          />

          <textarea
            name="instructions"
            placeholder={"Cooking steps (one per line)\nExample:\nWash the rice\nCook until soft"}
            value={form.instructions}
            onChange={handleChange}
            required
          />

          <div className="form-two-columns">
            <input
              type="text"
              name="cookingTime"
              placeholder="Cooking time (e.g. 30 mins)"
              value={form.cookingTime}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="servings"
              min="1"
              placeholder="Servings"
              value={form.servings}
              onChange={handleChange}
              required
            />
          </div>

          <select
            name="cookingStyle"
            value={form.cookingStyle}
            onChange={handleChange}
          >
            <option>No Onion / No Garlic</option>
            <option>Traditional Vegetarian</option>
          </select>

          <input
            type="url"
            name="image"
            placeholder="Recipe image URL (optional)"
            value={form.image}
            onChange={handleChange}
          />

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          <button
            type="submit"
            className="submit-recipe-btn"
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editRecipe
                ? "Update Recipe â™¡"
                : "Publish Recipe â™¡"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddRecipe;
