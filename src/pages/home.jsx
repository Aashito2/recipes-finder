import React from "react";
import Hero from "../component/hero";
import Contact from "../component/contact";
import image1 from '../assets/Chicken.jpg'
import spaghetti from '../assets/Spaghetti.webp'
import Chocolate from '../assets/ChocolateChipCookies.jpg'
import vegetable from '../assets/Vegetable.jpg'
import Product from '../component/section'
const home=[
  {
    id: 1,
    image:spaghetti,
    name: "Spaghetti Bolognese",
    time: "30 mins",
    calories: 450,
    ingredients: [
      "Spaghetti",
      "Minced beef",
      "Tomato sauce",
      "Onion",
      "Garlic",
      "Olive oil",
      "Salt",
      "Pepper"
    ],
    steps: [
      "Boil spaghetti.",
      "Cook onion and garlic in olive oil.",
      "Add minced beef, cook until brown.",
      "Stir in tomato sauce, simmer 15 minutes.",
      "Serve sauce over spaghetti."
    ]
  },
  {
    id: 2,
    image:image1,
    name: "Chicken Caesar Salad",
    time: "15 mins",
    calories: 350,
    ingredients: [
      "Romaine lettuce",
      "Grilled chicken breast",
      "Croutons",
      "Parmesan",
      "Caesar dressing"
    ],
    steps: [
      "Chop lettuce.",
      "Slice grilled chicken.",
      "Toss lettuce, chicken, and croutons.",
      "Drizzle Caesar dressing.",
      "Top with parmesan."
    ]
  },
  {
    id: 3,
    image:vegetable,
    name: "Vegetable Curry",
    time: "40 mins",
    calories: 400,
    ingredients: [
      "Potato",
      "Carrot",
      "Peas",
      "Onion",
      "Garlic",
      "Curry powder",
      "Coconut milk"
    ],
    steps: [
      "Fry onion and garlic.",
      "Add vegetables and stir.",
      "Add curry powder.",
      "Pour in coconut milk, simmer until soft.",
      "Serve with rice."
    ]
  },
  {
    id: 4,
    image:Chocolate,
    name: "Chocolate Chip Cookies",
    time: "25 mins",
    calories: 200,
    ingredients: [
      "Flour",
      "Butter",
      "Sugar",
      "Egg",
      "Baking soda",
      "Chocolate chips"
    ],
    steps: [
      "Mix butter, sugar, and egg.",
      "Add flour and baking soda.",
      "Fold in chocolate chips.",
      "Scoop onto baking tray.",
      "Bake 10–12 minutes at 180°C."
    ]
  }
]
function Home({Favorites, toggleFavorite}) {
  return (
    <>
      <Hero />
  <Product Home={home} Favorites={Favorites} toggleFavorite={toggleFavorite}/>
      <Contact/>
    </>
  );
}

export default Home;
