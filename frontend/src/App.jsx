
import { useEffect, useMemo, useState } from "react";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/recipes`;
const STORAGE_KEY = "janani-cloud-recipes";

const FALLBACK_IMAGE =
  "https://placehold.co/900x650/E5F4FF/315B7A?text=Janani%27s+Cloud+Kitchen";

// South Indian vegetarian food photographs
const FOOD_IMAGES = {
  idli: "https://commons.wikimedia.org/wiki/Special:FilePath/Idli_sambar_and_coconut_chutney.jpg",
  dosa: "https://commons.wikimedia.org/wiki/Special:FilePath/Masala_dosa_01.jpg",
  meals: "https://commons.wikimedia.org/wiki/Special:FilePath/A_Thali%2C_famous_South_Indian_meal_served_on_a_banana_leaf.jpg",
  sambar: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_Sambar.jpg",
  avial: "https://commons.wikimedia.org/wiki/Special:FilePath/Aviyal%2CKerala_cuisine.jpg",
  lemonRice: "https://commons.wikimedia.org/wiki/Special:FilePath/South_Indian_Lemon_rice.jpg",
  pongal: "https://commons.wikimedia.org/wiki/Special:FilePath/Sakkarai_pongal_in_a_pot.jpg",
  vada: "https://commons.wikimedia.org/wiki/Special:FilePath/Medu_Vadas.JPG",
  rasam: "https://commons.wikimedia.org/wiki/Special:FilePath/Tomato_Rasam.jpg",
  coconutRice: "https://commons.wikimedia.org/wiki/Special:FilePath/Coconut_rice.jpg",
  curdRice: "https://commons.wikimedia.org/wiki/Special:FilePath/Yogurt_and_Rice_aka_Curd_Rice.jpg",
  payasam: "https://commons.wikimedia.org/wiki/Special:FilePath/Payasam_parippu.jpg",
  mysorePak: "https://commons.wikimedia.org/wiki/Special:FilePath/Ghee_Mysore_Pak.jpg",
  chutney: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian_Coconute_chutney.jpg",
  poriyal: "https://commons.wikimedia.org/wiki/Special:FilePath/Beans_and_carrot_poriyal.JPG",
};

const IDLI_IMAGE = FOOD_IMAGES.idli;
const HERO_IMAGE = FOOD_IMAGES.meals;

const categories = [
  "All Recipes",
  "Breakfast & Tiffin",
  "Traditional Meals",
  "Sambar & Rasam",
  "Kootu & Poriyal",
  "Variety Rice",
  "Sweets & Payasam",
  "Traditional Snacks",
  "Chutneys & Podi",
];

const starterRecipes = [
  {
    id: 1,
    name: "Soft Idli & Coconut Chutney",
    category: "Breakfast & Tiffin",
    image: FOOD_IMAGES.idli,
    time: "25 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "Soft, fluffy idlis served with fresh coconut chutney.",
    ingredients: ["Idli rice", "Urad dal", "Fenugreek seeds", "Salt", "Fresh coconut", "Green chilli"],
    instructions: ["Soak rice and urad dal separately.", "Grind into a smooth batter.", "Mix and ferment overnight.", "Add salt and pour into idli moulds.", "Steam until soft and fluffy.", "Prepare coconut chutney and serve."],
    tip: "Allow the batter to ferment well for soft idlis.",
  },
  {
    id: 2,
    name: "Traditional Masala Dosa",
    category: "Breakfast & Tiffin",
    image: FOOD_IMAGES.dosa,
    time: "35 mins",
    servings: "3",
    style: "Traditional Vegetarian",
    description: "Crispy golden dosa filled with delicious potato masala.",
    ingredients: ["Dosa batter", "Potatoes", "Onion", "Green chilli", "Mustard seeds", "Curry leaves", "Turmeric"],
    instructions: ["Boil and mash potatoes.", "Temper mustard seeds and curry leaves.", "Add onion, chilli and turmeric.", "Mix in the potatoes.", "Spread dosa batter on a hot tawa.", "Add potato masala and fold."],
    tip: "Keep the tawa hot for a crispy dosa.",
  },
  {
    id: 3,
    name: "South Indian Veg Meals",
    category: "Traditional Meals",
    image: FOOD_IMAGES.meals,
    time: "50 mins",
    servings: "4",
    style: "Traditional Vegetarian",
    description: "A homely meal with rice, sambar, rasam and vegetable sides.",
    ingredients: ["Cooked rice", "Toor dal", "Tamarind", "Mixed vegetables", "Tomato", "Curd"],
    instructions: ["Cook rice until soft.", "Prepare vegetable sambar.", "Prepare a simple rasam.", "Make vegetable poriyal.", "Serve with curd and pickle."],
    tip: "Serve warm on a banana leaf for a traditional meal.",
  },
  {
    id: 4,
    name: "Arachuvitta Sambar",
    category: "Sambar & Rasam",
    image: FOOD_IMAGES.sambar,
    time: "40 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "Traditional sambar with freshly roasted and ground spices.",
    ingredients: ["Toor dal", "Tamarind", "Drumstick", "Tomato", "Coriander seeds", "Chana dal", "Dry red chilli", "Coconut"],
    instructions: ["Cook toor dal until soft.", "Roast coriander seeds, chana dal and chillies.", "Grind roasted spices with coconut.", "Boil tamarind water with vegetables.", "Add cooked dal and ground masala.", "Simmer and temper."],
    tip: "Freshly ground masala gives the sambar its special aroma.",
  },
  {
    id: 5,
    name: "Vegetable Avial",
    category: "Kootu & Poriyal",
    image: FOOD_IMAGES.avial,
    time: "35 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "A colourful medley of vegetables cooked with coconut and curd.",
    ingredients: ["Carrot", "Beans", "Drumstick", "Raw banana", "Ash gourd", "Coconut", "Green chilli", "Curd"],
    instructions: ["Cut vegetables into long pieces.", "Cook vegetables with turmeric.", "Grind coconut and green chilli.", "Mix the coconut paste into vegetables.", "Add beaten curd.", "Finish with curry leaves and coconut oil."],
    tip: "Do not overcook the vegetables.",
  },
  {
    id: 6,
    name: "South Indian Lemon Rice",
    category: "Variety Rice",
    image: FOOD_IMAGES.lemonRice,
    time: "20 mins",
    servings: "3",
    style: "No Onion / No Garlic",
    description: "Refreshing lemon rice with peanuts and curry leaves.",
    ingredients: ["Cooked rice", "Lemon", "Peanuts", "Mustard seeds", "Chana dal", "Urad dal", "Green chilli", "Turmeric"],
    instructions: ["Cool the cooked rice.", "Heat oil and add mustard seeds.", "Add dals, peanuts and chillies.", "Add turmeric and curry leaves.", "Mix in the rice.", "Add lemon juice and salt."],
    tip: "Add lemon juice after switching off the flame.",
  },
  {
    id: 7,
    name: "Sweet Sakkarai Pongal",
    category: "Sweets & Payasam",
    image: FOOD_IMAGES.pongal,
    time: "35 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "Temple-style sweet pongal made with rice, moong dal and jaggery.",
    ingredients: ["Raw rice", "Moong dal", "Jaggery", "Ghee", "Cashews", "Raisins", "Cardamom"],
    instructions: ["Roast moong dal lightly.", "Cook rice and dal until soft.", "Melt and strain jaggery.", "Add jaggery syrup to rice and dal.", "Simmer until combined.", "Add ghee-fried cashews and cardamom."],
    tip: "Use good-quality jaggery for a rich taste.",
  },
  {
    id: 8,
    name: "Traditional Medu Vada",
    category: "Traditional Snacks",
    image: FOOD_IMAGES.vada,
    time: "35 mins",
    servings: "4",
    style: "Traditional Vegetarian",
    description: "Crispy outside and soft inside urad dal vadas.",
    ingredients: ["Urad dal", "Green chilli", "Ginger", "Curry leaves", "Black pepper", "Salt", "Oil"],
    instructions: ["Soak urad dal.", "Grind with very little water.", "Mix in chilli, ginger and pepper.", "Shape the vadas with a hole in the centre.", "Deep fry until golden.", "Serve hot."],
    tip: "Grind with minimal water for fluffy vadas.",
  },
  {
    id: 9,
    name: "Tomato Rasam",
    category: "Sambar & Rasam",
    image: FOOD_IMAGES.rasam,
    time: "20 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "Comforting tomato rasam with pepper and cumin.",
    ingredients: ["Tomatoes", "Tamarind", "Rasam powder", "Black pepper", "Cumin", "Mustard seeds", "Curry leaves"],
    instructions: ["Crush tomatoes and soak tamarind.", "Prepare tamarind water with tomato.", "Add rasam powder and salt.", "Simmer gently.", "Add crushed pepper and cumin.", "Temper mustard seeds and curry leaves."],
    tip: "Avoid boiling rasam for too long.",
  },
  {
    id: 10,
    name: "Coconut Rice",
    category: "Variety Rice",
    image: FOOD_IMAGES.coconutRice,
    time: "20 mins",
    servings: "3",
    style: "No Onion / No Garlic",
    description: "Fragrant rice mixed with fresh coconut and a simple tempering.",
    ingredients: ["Cooked rice", "Fresh coconut", "Mustard seeds", "Urad dal", "Cashews", "Green chilli", "Curry leaves"],
    instructions: ["Cool cooked rice.", "Heat coconut oil.", "Add mustard seeds and urad dal.", "Add cashews and curry leaves.", "Add grated coconut.", "Mix in rice and salt."],
    tip: "Use fresh coconut for the best flavour.",
  },
  {
    id: 11,
    name: "Traditional Curd Rice",
    category: "Traditional Meals",
    image: FOOD_IMAGES.curdRice,
    time: "15 mins",
    servings: "3",
    style: "No Onion / No Garlic",
    description: "Creamy curd rice with a gentle mustard and curry leaf tempering.",
    ingredients: ["Cooked rice", "Curd", "Milk", "Mustard seeds", "Ginger", "Green chilli", "Curry leaves"],
    instructions: ["Mash cooked rice.", "Mix in milk and cool.", "Add fresh curd and salt.", "Prepare tempering with mustard and ginger.", "Pour over the rice.", "Garnish with coriander."],
    tip: "Add milk before curd to keep the rice creamy.",
  },
  {
    id: 12,
    name: "Paruppu Payasam",
    category: "Sweets & Payasam",
    image: FOOD_IMAGES.payasam,
    time: "35 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "Traditional moong dal payasam with jaggery and coconut milk.",
    ingredients: ["Moong dal", "Jaggery", "Coconut milk", "Cardamom", "Ghee", "Cashews", "Raisins"],
    instructions: ["Roast moong dal lightly.", "Cook until soft.", "Melt jaggery and strain.", "Mix jaggery syrup with dal.", "Add coconut milk and warm gently.", "Finish with cardamom and nuts."],
    tip: "Do not boil coconut milk vigorously.",
  },
  {
    id: 13,
    name: "Mysore Pak",
    category: "Sweets & Payasam",
    image: FOOD_IMAGES.mysorePak,
    time: "40 mins",
    servings: "12 pieces",
    style: "No Onion / No Garlic",
    description: "Rich traditional sweet made with gram flour, sugar and ghee.",
    ingredients: ["Besan", "Sugar", "Ghee", "Water"],
    instructions: ["Sieve the besan.", "Grease a tray with ghee.", "Prepare sugar syrup.", "Add besan gradually while stirring.", "Add warm ghee in batches.", "Pour into tray and cut while warm."],
    tip: "Keep stirring continuously for the right texture.",
  },
  {
    id: 14,
    name: "Fresh Coconut Chutney",
    category: "Chutneys & Podi",
    image: FOOD_IMAGES.chutney,
    time: "10 mins",
    servings: "4",
    style: "No Onion / No Garlic",
    description: "Fresh coconut chutney that pairs beautifully with idli and dosa.",
    ingredients: ["Fresh coconut", "Roasted gram", "Green chilli", "Ginger", "Salt", "Mustard seeds", "Curry leaves"],
    instructions: ["Add coconut, roasted gram, chilli and ginger to a mixer.", "Grind with a little water.", "Transfer to a bowl.", "Temper mustard seeds.", "Add curry leaves and pour over chutney."],
    tip: "Add water little by little.",
  },
  {
    id: 15,
    name: "Beans Poriyal",
    category: "Kootu & Poriyal",
    image: FOOD_IMAGES.poriyal,
    time: "20 mins",
    servings: "3",
    style: "No Onion / No Garlic",
    description: "Simple beans poriyal with coconut and traditional tempering.",
    ingredients: ["French beans", "Fresh coconut", "Mustard seeds", "Urad dal", "Green chilli", "Curry leaves", "Turmeric"],
    instructions: ["Wash and chop beans.", "Heat oil and add mustard seeds.", "Add urad dal and curry leaves.", "Add beans, turmeric and salt.", "Cover and cook until tender.", "Mix in fresh coconut."],
    tip: "Keep the beans slightly crisp.",
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

:root {
  --sky: #83BDEB;
  --sky-dark: #397FAF;
  --sky-light: #E5F4FF;
  --page: #F3F9FF;
  --white: #FFFFFF;
  --black: #171717;
  --grey: #526477;
  --border: #DCEAF5;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--page);
  color: var(--black);
  font-family: 'DM Sans', sans-serif;
}

button, input, textarea, select { font: inherit; }
button { cursor: pointer; }

.app {
  min-height: 100vh;
  background: var(--page);
  color: var(--black);
}

.navbar {
  min-height: 76px;
  padding: 14px 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  background: white;
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}

.logo {
  color: #172D40;
  text-decoration: none;
  font-family: 'Playfair Display', serif;
  font-size: 23px;
  font-weight: 800;
  white-space: nowrap;
}

.logo span, .footer h2 span { color: var(--sky-dark); }

.nav-links {
  display: flex;
  gap: 25px;
  align-items: center;
}

.nav-links a {
  color: #202020;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
}

.nav-links a:hover { color: var(--sky-dark); }

.share-button, .explore-button, .submit-button {
  border: none;
  border-radius: 12px;
  background: var(--sky);
  color: #142B3D;
  font-weight: 700;
  padding: 12px 18px;
  transition: .2s;
}

.share-button:hover, .explore-button:hover, .submit-button:hover {
  background: #B9DDF8;
  transform: translateY(-1px);
}

.hero {
  padding: 75px 7%;
  background: linear-gradient(120deg, #DFF1FF 0%, #FFFFFF 55%, #D7EDFF 100%);
}

.hero-inner {
  max-width: 1180px;
  margin: auto;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 45px;
}

.hero-label, .eyebrow {
  color: var(--sky-dark);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
}

.hero h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(38px, 5vw, 62px);
  line-height: 1.13;
  color: #172D40;
  margin: 18px 0;
}

.hero p {
  color: #43586B;
  font-size: 16px;
  line-height: 1.8;
  max-width: 510px;
}

.hero-art {
  width: 100%;
  height: 360px;
  background: white;
  border: 8px solid white;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 16px 38px rgba(65,126,170,.12);
}

.hero-art img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.search-box {
  margin-top: 25px;
  max-width: 470px;
  display: flex;
  background: white;
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 7px 13px;
  align-items: center;
  gap: 10px;
}

.search-box span {
  color: var(--sky-dark);
  font-size: 21px;
}

.search-box input {
  width: 100%;
  border: none;
  outline: none;
  padding: 10px 0;
  color: var(--black);
  background: transparent;
}

.hero .explore-button { margin-top: 18px; }

.section {
  width: min(1180px, 90%);
  margin: auto;
  padding: 58px 0;
}

.section-heading {
  text-align: center;
  margin-bottom: 30px;
}

.section-heading h2 {
  font-family: 'Playfair Display', serif;
  font-size: 34px;
  margin: 10px 0;
  color: #172D40;
}

.section-heading p {
  color: var(--grey);
  font-size: 14px;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin: 25px auto 0;
}

.category-button {
  padding: 10px 17px;
  border-radius: 30px;
  border: 1px solid var(--border);
  background: white;
  color: #202020;
  font-size: 12px;
  font-weight: 700;
  transition: .2s;
}

.category-button:hover, .category-button.active {
  background: var(--sky);
  border-color: var(--sky);
  color: #142B3D;
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 25px;
  margin-top: 30px;
}

.recipe-card {
  min-width: 0;
  background: white;
  border: 1px solid var(--border);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 5px 22px rgba(65,126,170,.07);
  transition: transform .25s, box-shadow .25s;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 30px rgba(65,126,170,.13);
}

.recipe-card-image {
  width: 100%;
  height: 210px;
  position: relative;
  overflow: hidden;
  background: var(--sky-light);
}

.recipe-card-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform .4s;
}

.recipe-card:hover .recipe-card-image img {
  transform: scale(1.035);
}

.image-label {
  position: absolute;
  left: 12px;
  bottom: 12px;
  background: rgba(255,255,255,.95);
  border: 1px solid var(--border);
  border-radius: 20px;
  color: #315B7A;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 7px 10px;
}

.recipe-card-content { padding: 19px; }

.recipe-category {
  color: var(--sky-dark);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.recipe-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 19px;
  line-height: 1.35;
  margin: 9px 0;
  color: #171717;
}

.recipe-card p {
  font-size: 12px;
  line-height: 1.7;
  color: var(--grey);
  min-height: 42px;
  margin: 0;
}

.recipe-card-info {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 13px 0;
  margin-top: 13px;
  border-top: 1px solid var(--border);
  color: #42586A;
  font-size: 11px;
}

.view-recipe {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  background: var(--sky-light);
  border: 1px solid #C9E4F8;
  border-radius: 11px;
  padding: 12px 14px;
  color: #172D40;
  font-size: 12px;
  font-weight: 800;
  transition: .2s;
}

.view-recipe:hover { background: var(--sky); }

.about-section {
  padding: 55px 7%;
  background: #E5F4FF;
  text-align: center;
}

.about-section h2 {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  color: #172D40;
}

.about-section p {
  max-width: 700px;
  margin: auto;
  color: #465D70;
  line-height: 1.9;
  font-size: 14px;
}

.recipe-detail {
  width: min(950px, 92%);
  margin: 35px auto 60px;
  background: white;
  border: 1px solid var(--border);
  border-radius: 23px;
  padding: 30px;
  box-shadow: 0 8px 30px rgba(65,126,170,.08);
}

.back-button {
  border: none;
  background: var(--sky-light);
  color: #172D40;
  border-radius: 10px;
  padding: 10px 15px;
  font-weight: 700;
}

.detail-heading {
  text-align: center;
  margin-top: 28px;
}

.detail-heading h1 {
  font-family: 'Playfair Display', serif;
  font-size: 36px;
  color: #172D40;
  margin: 10px 0;
}

.detail-heading p {
  color: var(--grey);
  line-height: 1.7;
}

.detail-meta {
  color: var(--sky-dark);
  font-size: 12px;
  font-weight: 700;
}

.detail-image {
  width: min(100%, 440px);
  height: 300px;
  margin: 25px auto;
  border-radius: 19px;
  overflow: hidden;
  background: var(--sky-light);
  box-shadow: 0 6px 22px rgba(65,126,170,.12);
}

.detail-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.detail-content {
  display: grid;
  grid-template-columns: .9fr 1.3fr;
  gap: 18px;
  margin-top: 25px;
}

.detail-panel {
  padding: 22px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: #F7FBFF;
  min-width: 0;
}

.detail-panel h2 {
  color: #172D40;
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  margin: 0 0 17px;
}

.ingredient-list {
  padding-left: 20px;
  margin: 0;
}

.ingredient-list li {
  color: #273746;
  line-height: 1.9;
  font-size: 13px;
  padding-left: 3px;
}

.instruction-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0;
  margin: 0;
}

.instruction-step {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: #273746;
  line-height: 1.7;
  font-size: 13px;
}

.step-number {
  display: flex;
  flex-shrink: 0;
  width: 25px;
  height: 25px;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background: var(--sky);
  color: #142B3D;
  font-size: 11px;
  font-weight: 800;
}

.tip-box {
  margin-top: 18px;
  padding: 18px;
  border-radius: 14px;
  background: var(--sky-light);
  border: 1px solid var(--border);
}

.tip-box h3 {
  margin: 0 0 8px;
  color: #172D40;
  font-size: 15px;
}

.tip-box p {
  color: #43586B;
  font-size: 13px;
  line-height: 1.7;
  margin: 0;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(20,40,60,.58);
  overflow-y: auto;
}

.modal {
  position: relative;
  width: min(560px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  background: white;
  border-radius: 20px;
  padding: 27px;
  box-shadow: 0 15px 50px rgba(0,0,0,.18);
}

.modal h2 {
  font-family: 'Playfair Display', serif;
  color: #172D40;
  margin: 0 0 8px;
}

.modal > p {
  color: var(--grey);
  font-size: 13px;
  margin-bottom: 22px;
}

.modal-close {
  position: absolute;
  right: 18px;
  top: 15px;
  border: none;
  background: var(--sky-light);
  color: #172D40;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-size: 20px;
}

.form-group { margin-bottom: 15px; }

.form-group label {
  display: block;
  color: #202020;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 7px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px;
  outline: none;
  color: #171717;
  background: #F8FBFF;
  font-size: 13px;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--sky);
  box-shadow: 0 0 0 3px rgba(131,189,235,.15);
}

.form-group textarea { resize: vertical; }

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.submit-button {
  width: 100%;
  margin-top: 8px;
}

.message {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 60;
  background: white;
  color: #172D40;
  border: 1px solid var(--border);
  box-shadow: 0 5px 20px rgba(0,0,0,.1);
  border-radius: 12px;
  padding: 14px 18px;
  font-size: 13px;
}

.empty-state {
  text-align: center;
  padding: 50px 15px;
  color: var(--grey);
}

.empty-state h3 {
  color: #172D40;
  font-family: 'Playfair Display', serif;
}

.footer {
  text-align: center;
  padding: 30px 15px;
  background: white;
  border-top: 1px solid var(--border);
}

.footer h2 {
  font-family: 'Playfair Display', serif;
  color: #172D40;
  font-size: 23px;
}

.footer p {
  color: var(--grey);
  font-size: 12px;
  line-height: 1.8;
}

@media(max-width: 900px) {
  .hero-inner { grid-template-columns: 1fr; }
  .hero-art { max-width: 540px; margin: auto; }
  .recipe-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .nav-links { gap: 12px; }
}

@media(max-width: 600px) {
  .navbar {
    flex-wrap: wrap;
    justify-content: center;
    padding: 13px;
  }

  .logo {
    width: 100%;
    text-align: center;
    font-size: 21px;
  }

  .nav-links {
    width: 100%;
    justify-content: center;
    gap: 15px;
    flex-wrap: wrap;
  }

  .nav-links a { font-size: 11px; }
  .hero { padding: 48px 6%; }
  .hero h1 { font-size: 40px; }
  .hero-art { height: 250px; }
  .section { padding: 42px 0; }
  .section-heading h2 { font-size: 28px; }
  .recipe-grid { grid-template-columns: 1fr; gap: 20px; }
  .recipe-card-image { height: 230px; }
  .detail-content { grid-template-columns: 1fr; }
  .recipe-detail { padding: 17px; }
  .detail-heading h1 { font-size: 28px; }
  .detail-image { height: 230px; }
  .form-row { grid-template-columns: 1fr; }
  .modal { padding: 22px 17px; }
}
`;

function toList(value) {
  if (Array.isArray(value)) return value;

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return value.split("\n").map(item => item.trim()).filter(Boolean);
    }
  }

  return [];
}

function RecipePhoto({ recipe, className = "" }) {
  const [failed, setFailed] = useState(false);

  const imageUrl =
    recipe.image || recipe.imageUrl || FALLBACK_IMAGE;

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  return (
    <img
      className={className}
      src={failed ? FALLBACK_IMAGE : imageUrl}
      alt={recipe.name || "South Indian vegetarian dish"}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function App() {
  const [recipes, setRecipes] = useState(starterRecipes);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Recipes");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const emptyRecipe = {
    name: "",
    category: "Breakfast & Tiffin",
    image: "",
    time: "",
    servings: "",
    description: "",
    ingredients: "",
    instructions: "",
    style: "Traditional Vegetarian",
    tip: "",
  };

  const [newRecipe, setNewRecipe] = useState(emptyRecipe);

  useEffect(() => {
    let mounted = true;

    async function loadRecipes() {
      let savedRecipes = [];

      try {
        const saved = JSON.parse(
          localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (Array.isArray(saved)) savedRecipes = saved;
      } catch {
        savedRecipes = [];
      }

      let serverRecipes = [];

      try {
        const response = await fetch(API_URL);

        if (response.ok) {
          const data = await response.json();

          serverRecipes = Array.isArray(data)
            ? data
            : Array.isArray(data.recipes)
              ? data.recipes
              : [];
        }
      } catch {
        // Continue with local recipes.
      }

      if (!mounted) return;

      const combined = [
        ...serverRecipes,
        ...savedRecipes,
        ...starterRecipes,
      ];

      const unique = [];
      const seen = new Set();

      combined.forEach(recipe => {
        const key = recipe.name?.trim().toLowerCase();

        if (key && !seen.has(key)) {
          seen.add(key);
          unique.push(recipe);
        }
      });

      setRecipes(unique);
    }

    loadRecipes();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => setMessage(""), 4000);

    return () => clearTimeout(timer);
  }, [message]);

  const filteredRecipes = useMemo(() => {
    const query = search.trim().toLowerCase();

    return recipes.filter(recipe => {
      const matchesCategory =
        activeCategory === "All Recipes" ||
        recipe.category === activeCategory;

      const matchesSearch =
        !query ||
        recipe.name?.toLowerCase().includes(query) ||
        recipe.description?.toLowerCase().includes(query) ||
        recipe.category?.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [recipes, search, activeCategory]);

  function updateField(event) {
    const { name, value } = event.target;

    setNewRecipe(previous => ({
      ...previous,
      [name]: value,
    }));
  }

  async function addRecipe(event) {
    event.preventDefault();

    if (saving) return;

    const recipe = {
      ...newRecipe,
      id: Date.now(),
      name: newRecipe.name.trim(),
      image: newRecipe.image.trim() || FALLBACK_IMAGE,
      time: newRecipe.time.trim() || "30 mins",
      servings: newRecipe.servings.trim() || "4",
      ingredients: newRecipe.ingredients
        .split("\n")
        .map(item => item.trim())
        .filter(Boolean),
      instructions: newRecipe.instructions
        .split("\n")
        .map(item => item.trim())
        .filter(Boolean),
    };

    const updated = [recipe, ...recipes];

    setRecipes(updated);
    setSaving(true);

    try {
      const customRecipes = updated.filter(
        item =>
          !starterRecipes.some(
            starter =>
              starter.name.toLowerCase() ===
              item.name?.toLowerCase()
          )
      );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(customRecipes)
      );
    } catch {
      setMessage(
        "Browser storage is full. Recipe may not be saved locally."
      );
    }

    let savedOnServer = false;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(recipe),
      });

      savedOnServer = response.ok;
    } catch {
      // Local storage remains the fallback.
    }

    setNewRecipe(emptyRecipe);
    setShowAddForm(false);
    setSaving(false);

    setMessage(
      savedOnServer
        ? "Your recipe was shared successfully!"
        : "Recipe saved in this browser."
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function goHome() {
    setSelectedRecipe(null);
    setActiveCategory("All Recipes");
    setSearch("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function openRecipe(recipe) {
    setSelectedRecipe(recipe);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="app">
      <style>{styles}</style>

      <header className="navbar">
        <a href="#home" className="logo" onClick={goHome}>
          Janani's <span>Cloud Kitchen ♡</span>
        </a>

        <nav className="nav-links">
          <a href="#home" onClick={goHome}>Home</a>
          <a href="#explore" onClick={() => setSelectedRecipe(null)}>Explore</a>
          <a href="#categories" onClick={() => setSelectedRecipe(null)}>Categories</a>
          <a href="#about" onClick={() => setSelectedRecipe(null)}>About</a>
        </nav>

        <button
          className="share-button"
          onClick={() => setShowAddForm(true)}
        >
          + Share Recipe
        </button>
      </header>

      {!selectedRecipe && (
        <>
          <section className="hero" id="home">
            <div className="hero-inner">
              <div>
                <span className="hero-label">
                  COOK • SHARE • DISCOVER
                </span>

                <h1>
                  A Taste of
                  <br />
                  South Indian
                  <br />
                  Tradition 	♡
                </h1>

                <p>
                  Discover beautiful homemade vegetarian recipes,
                  traditional flavours and everyday favourites,
                  all in one little kitchen.
                </p>

                <div className="search-box">
                  <span>âŒ•</span>

                  <input
                    type="search"
                    placeholder="Search your favourite recipe..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                </div>

                <button
                  className="explore-button"
                  onClick={() =>
                    document.getElementById("explore")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                >
                  Explore Recipes →
                </button>
              </div>

              <div className="hero-art">
                <RecipePhoto
                  recipe={{
                    name: "South Indian Vegetarian Food",
                    image: HERO_IMAGE,
                  }}
                />
              </div>
            </div>
          </section>

          <section className="section" id="categories">
            <div className="section-heading">
              <span className="eyebrow">
                EXPLORE THE KITCHEN
              </span>

              <h2>Find Your Favourite</h2>

              <p>
                A collection of traditional vegetarian delights.
              </p>
            </div>

            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-button ${
                    activeCategory === category ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(category);

                    document.getElementById("explore")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          <section className="section" id="explore">
            <div className="section-heading">
              <span className="eyebrow">
                MADE WITH LOVE ♡
              </span>

              <h2>
                {activeCategory === "All Recipes"
                  ? "Our Delicious Recipes"
                  : activeCategory}
              </h2>

              <p>
                Simple ingredients. Traditional flavours. Happy cooking.
              </p>
            </div>

            <div className="recipe-grid">
              {filteredRecipes.map((recipe, index) => (
                <article
                  className="recipe-card"
                  key={recipe.id || recipe.name || index}
                >
                  <div className="recipe-card-image">
                    <RecipePhoto recipe={recipe} />

                    <span className="image-label">
                      JANANI'S KITCHEN ♡¡
                    </span>
                  </div>

                  <div className="recipe-card-content">
                    <span className="recipe-category">
                      {recipe.category}
                    </span>

                    <h3>{recipe.name}</h3>

                    <p>{recipe.description}</p>

                    <div className="recipe-card-info">
                      <span>â—· {recipe.time || "30 mins"}</span>
                      <span>♡
                        ¡ {recipe.servings || "4"} servings</span>
                    </div>

                    <button
                      className="view-recipe"
                      onClick={() => openRecipe(recipe)}
                    >
                      View Recipe <span>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredRecipes.length === 0 && (
              <div className="empty-state">
                <h3>No recipes found ♡¡</h3>

                <p>Try another search or category.</p>

                <button
                  className="explore-button"
                  onClick={goHome}
                >
                  Show All Recipes
                </button>
              </div>
            )}
          </section>

          <section className="about-section" id="about">
            <span className="eyebrow">
              WELCOME TO OUR LITTLE KITCHEN
            </span>

            <h2>Janani's Cloud Kitchen ♡¡</h2>

            <p>
              A little space dedicated to South Indian vegetarian cooking.
              From soft idlis and flavourful sambar to traditional sweets,
              discover recipes made with love and inspired by home.
            </p>
          </section>
        </>
      )}

      {selectedRecipe && (
        <main className="recipe-detail">
          <button
            className="back-button"
            onClick={() => {
              setSelectedRecipe(null);

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            â† Back to Recipes
          </button>

          <div className="detail-heading">
            <span className="recipe-category">
              {selectedRecipe.category}
            </span>

            <h1>{selectedRecipe.name}</h1>

            <p>{selectedRecipe.description}</p>

            <div className="detail-meta">
              â—· {selectedRecipe.time || "30 mins"}
              &nbsp; • &nbsp;
              {selectedRecipe.servings || "4"} servings
            </div>
          </div>

          <div className="detail-image">
            <RecipePhoto recipe={selectedRecipe} />
          </div>

          <div className="detail-content">
            <section className="detail-panel">
              <h2>Ingredients</h2>

              <ul className="ingredient-list">
                {toList(selectedRecipe.ingredients).map(
                  (ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  )
                )}
              </ul>
            </section>

            <section className="detail-panel">
              <h2>Cooking Instructions</h2>

              <ol className="instruction-list">
                {toList(selectedRecipe.instructions).map(
                  (step, index) => (
                    <li className="instruction-step" key={index}>
                      <span className="step-number">
                        {index + 1}
                      </span>

                      <span>{step}</span>
                    </li>
                  )
                )}
              </ol>
            </section>
          </div>

          {selectedRecipe.style && (
            <div className="tip-box">
              <h3>Cooking Style</h3>
              <p>{selectedRecipe.style}</p>
            </div>
          )}

          {selectedRecipe.tip && (
            <div className="tip-box">
              <h3>Janani's Kitchen Tip ♡¡</h3>
              <p>{selectedRecipe.tip}</p>
            </div>
          )}
        </main>
      )}

      {showAddForm && (
        <div
          className="modal-overlay"
          onClick={event => {
            if (
              event.target === event.currentTarget &&
              !saving
            ) {
              setShowAddForm(false);
            }
          }}
        >
          <div className="modal">
            <button
              className="modal-close"
              disabled={saving}
              onClick={() => setShowAddForm(false)}
            >
              Ã—
            </button>

            <h2>Share Your Recipe ♡¡</h2>

            <p>
              Share your favourite homemade vegetarian recipe.
            </p>

            <form onSubmit={addRecipe}>
              <div className="form-group">
                <label>Recipe Name *</label>

                <input
                  name="name"
                  value={newRecipe.name}
                  onChange={updateField}
                  placeholder="Enter recipe name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>

                <select
                  name="category"
                  value={newRecipe.category}
                  onChange={updateField}
                >
                  {categories
                    .filter(item => item !== "All Recipes")
                    .map(item => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-group">
                <label>Image URL</label>

                <input
                  name="image"
                  type="url"
                  value={newRecipe.image}
                  onChange={updateField}
                  placeholder="Paste your recipe image URL"
                />
              </div>

              <div className="form-group">
                <label>Description</label>

                <textarea
                  name="description"
                  value={newRecipe.description}
                  onChange={updateField}
                  rows="3"
                  placeholder="Describe your recipe"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Cooking Time</label>

                  <input
                    name="time"
                    value={newRecipe.time}
                    onChange={updateField}
                    placeholder="30 mins"
                  />
                </div>

                <div className="form-group">
                  <label>Servings</label>

                  <input
                    name="servings"
                    value={newRecipe.servings}
                    onChange={updateField}
                    placeholder="4"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Ingredients (one per line)</label>

                <textarea
                  name="ingredients"
                  value={newRecipe.ingredients}
                  onChange={updateField}
                  rows="4"
                  placeholder={"Rice\nCoconut\nSalt"}
                />
              </div>

              <div className="form-group">
                <label>Instructions (one step per line)</label>

                <textarea
                  name="instructions"
                  value={newRecipe.instructions}
                  onChange={updateField}
                  rows="5"
                  placeholder={"Prepare ingredients\nCook until ready"}
                />
              </div>

              <div className="form-group">
                <label>Cooking Style</label>

                <select
                  name="style"
                  value={newRecipe.style}
                  onChange={updateField}
                >
                  <option>No Onion / No Garlic</option>
                  <option>Traditional Vegetarian</option>
                </select>
              </div>

              <div className="form-group">
                <label>Kitchen Tip</label>

                <textarea
                  name="tip"
                  value={newRecipe.tip}
                  onChange={updateField}
                  rows="2"
                  placeholder="Share your cooking tip"
                />
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={saving}
              >
                {saving ? "Sharing..." : "Share My Recipe ♡¡"}
              </button>
            </form>
          </div>
        </div>
      )}

      {message && (
        <div className="message" role="status">
          {message}
        </div>
      )}

      <footer className="footer">
        <h2>
          Janani's <span>Cloud Kitchen ♡¡</span>
        </h2>

        <p>
          Cook with love. Share with joy. Keep traditions alive.
        </p>

        <p>
          Â© {new Date().getFullYear()} Janani's Cloud Kitchen
        </p>
      </footer>
    </div>
  );
}

export default App;
