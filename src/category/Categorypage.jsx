import { useParams } from "react-router-dom";
import { Allrecipes } from "./data";
import { MdOutlineWatchLater } from "react-icons/md";
import { FaFireAlt } from "react-icons/fa";
import { useFavorites } from "../app/favourite"; 

function CategoryPage() {
  const { id } = useParams();
  const category = Allrecipes.find(item => item.id === parseInt(id));
  const { addFavorite, removeFavorite, favorites } = useFavorites(); 

  if (!category) return <p>Category not found</p>;

  return (
    <div className="mb-20 mt-10">
      <h1 className="text-3xl ml-2 font-bold mb-5">{category.name}</h1>
      <div className="grid grid-cols-3 gap-4">
        {category.array.map(recipe => {
          const isFavorite = favorites.some(item => item.id === recipe.id); 

          return (
            <div key={recipe.id} className="p-4 hover:scale-90 duration-200 shadow rounded">
              <img
                className="object-cover rounded-[15px] h-100 w-[450px]"
                src={recipe.image}
                alt=""
              />
              <h2 className="text-xl font-semibold">{recipe.name} </h2>
              <ul className="list-disc ml-5">
                {recipe.ingredients.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
              <p className="flex gap-4 mt-3">
                <FaFireAlt className=" ml-1 mt-1" /> {recipe.time} |
                <MdOutlineWatchLater className="mt-1" /> {recipe.calories} kcal
              </p>

              {/* ✅ Favorite button */}
              {isFavorite ? (
                <button
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => removeFavorite(recipe.id)}
                >
                  Remove from Favorites
                </button>
              ) : (
                <button
                  className="mt-2 bg-green-500 text-white px-3 py-1 rounded"
                  onClick={() => addFavorite(recipe)}
                >
                  Add to Favorites
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CategoryPage;

