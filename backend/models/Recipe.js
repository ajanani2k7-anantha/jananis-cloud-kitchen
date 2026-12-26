
const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    cookingTime: {
      type: String,
      default: ""
    },

    servings: {
      type: Number,
      default: 2
    },

    cookingStyle: {
      type: String,
      default: "No Onion / No Garlic"
    },

    difficulty: {
      type: String,
      default: "Easy"
    },

    ingredients: {
      type: [String],
      default: []
    },

    instructions: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Recipe", recipeSchema);
