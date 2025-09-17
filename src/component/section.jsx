import { useState } from "react";
import { FaFireAlt } from "react-icons/fa";
import { MdOutlineWatchLater } from "react-icons/md";
import { Link } from "react-router-dom";
import { Allrecipes } from "../category/data";
import lunch from "../assets/lunch.avif";
import breakfast from "../assets/Breakfast.jpg";
import dinner from "../assets/dinner.jpeg";
import snacks from "../assets/snacks.jpg";
import dessert from "../assets/dessert.jpg";
import { useFavorites } from '../app/favourite';

const meals = [
  { id: 1, name: "Breakfast", image: breakfast },
  { id: 2, name: "Lunch", image: lunch },
  { id: 3, name: "Dinner", image: dinner },
  { id: 4, name: "Snack", image: snacks },
  { id: 5, name: "Dessert", image: dessert },
];

function Product({ Home,toggleFavorite,Favorites }) {
  const [searchTerm, setSearchTerm] = useState("");
 

  const handleToggle = (item) => {
    if (Favorites.some(fav => fav.id === item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  const filteredFoods = Home.filter((food) =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredCategories = Allrecipes.map((caty) => {
    const filteredArray = caty.array.filter((recipe) =>
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return { ...caty, array: filteredArray };
  }).filter((caty) => searchTerm !== "" && caty.array.length > 0);

  const filteredMeals = searchTerm
    ? meals.filter((meal) =>
        meal.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : meals;

  return (
    <>
      <div className="flex justify-center mt-6">
        <input
          type="text"
          placeholder="Search foods, meals or recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 rounded-lg shadow border border-gray-300 focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
      </div>

      

      {filteredCategories.map((caty) => (
        <div key={caty.id} className="mb-20 mt-10">
          <h1 className="text-3xl ml-2 font-bold mb-5">{caty.name}</h1>
          <div className="grid grid-cols-3 gap-4">
            {caty.array.map((recipe) => {
              const isFavorite = Favorites.some(fav => fav.id === recipe.id);
              return (
                <div key={recipe.id} className="p-4 hover:scale-90 duration-200 shadow rounded relative">
                  <img className="object-cover rounded-[15px] h-60 w-full" src={recipe.image} alt={recipe.name} />
                  {isFavorite ? (
                    <button onClick={() => toggleFavorite(recipe)} className="absolute top-4 right-4 text-red-500 text-3xl">❤️</button>
                  ) : (
                    <button onClick={() => toggleFavorite (recipe)} className="absolute top-4 right-4 text-white text-3xl">🤍</button>
                  )}
                  <h2 className="text-xl font-semibold">{recipe.name}</h2>
                  <ul className="list-disc ml-5">
                    {recipe.ingredients.map((item, index) => (<li key={index}>{item}</li>))}
                  </ul>
                  <p className="flex gap-4 mt-3">
                    <FaFireAlt className="mt-1" /> {recipe.time} |{" "}
                    <MdOutlineWatchLater className="mt-1" /> {recipe.calories} kcal
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div>
        <h1 className="text-xl ml-50 font-bold">Browse By Meal Type</h1>

       <div className="flex my-10 mx-5 space-x-4 overflow-x-auto">
          {filteredMeals.map((meal) => (
            <>
            <div key={meal.id} className="group relative min-w-[150px] mt-10 h-40 overflow-hidden rounded-xl shadow-lg hover:scale-90 transition-transform duration-200">
              <Link to={`/Allrecipes/${meal.id}`}>
                <img className=" w-full h-full  object-cover" src={meal.image} alt={meal.name} />
              </Link>
              
             <div className="absolute md:hidden inset-0 bg-black flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 justify-center">
                  <h3 className="text-white text-2xl font-semibold">
                    {meal.name}
                  </h3>
                </div>
                
                
            </div>
            
            
              
              <div className="md:flex items-center hidden justify-center">
                <h1 className="ml-[-200px] mt-[-160px]  font-bold">
                  {meal.name}
                </h1>
              </div>
              </>
          ))}
          
        </div>
      </div>
    </>
  );
}

export default Product;
