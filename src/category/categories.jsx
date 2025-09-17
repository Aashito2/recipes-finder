import { useState } from "react";
import { MdOutlineFavoriteBorder, MdFavorite } from "react-icons/md";
import { FaFireAlt } from "react-icons/fa";
import { MdOutlineWatchLater } from "react-icons/md";
import { Allrecipes } from "../category/data";
import { Link } from "react-router-dom";
import viewPage from "./view";

function Categories({ Favorites, toggleFavorite }) {
  const [selectedCategory, setSelectedCategory] = useState("Breakfast");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter recipes by search term within the selected category
  const currentCategory = Allrecipes.find(
    (caty) => caty.name === selectedCategory
  );

  const filteredRecipes = currentCategory?.array.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="categories-page p-5">
      <h1 className="text-2xl font-bold mb-5">Select a Category</h1>

      {/* Search Bar */}
      <div className="mb-5 ml-5 flex relative">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full max-w-md"
        />
      </div>

      {/* All Category Buttons */}
      <div className="flex flex-wrap absolute mt-[-60px] ml-150 gap-4">
        {Allrecipes.map((caty) => (
          <button
            key={caty.id}
            onClick={() => setSelectedCategory(caty.name)}
            className={`px-4 py-2 rounded font-semibold transition-colors duration-200 ${
              selectedCategory === caty.name
                ? "bg-rose-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-rose-400 hover:text-white"
            }`}
          >
            {caty.name}
          </button>
        ))}
      </div>

      {/* Recipes for Selected Category */}
      <div className="grid md:grid-cols-3 mt-20 gap-6">
        {filteredRecipes?.map((recipe) => (
          <div
            key={recipe.id}
            className="p-4 hover:scale-95 transition-transform duration-200 shadow rounded relative"
          >
            <Link to={`/view/${recipe.id}`}>
              <img
                className="object-cover rounded-[15px] h-60 w-full"
                src={recipe.image}
                alt={recipe.name}
              />
            </Link>

            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(recipe)}
              className="absolute top-2 right-2 text-2xl text-rose-500"
            >
              {(Favorites || []).some((fav) => fav.id === recipe.id) ? (
                <MdFavorite />
              ) : (
                <MdOutlineFavoriteBorder />
              )}
            </button>

            <h3 className="text-xl font-semibold mt-3">{recipe.name}</h3>
            <h2 className="absolute  ml-5 font-bold text-gray-600">{recipe.country}</h2>
            {/* Ingredients */}
            <ul className="list-disc ml-5 mt-5">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            {/* Time & Calories */}
            <p className="flex gap-4 mt-3 items-center">
              <FaFireAlt className="mt-1" /> {recipe.time} |{" "}
              <MdOutlineWatchLater className="mt-1" /> {recipe.calories} kcal
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
