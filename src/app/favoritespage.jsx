// favouritepage.jsx
import { useFavorites } from "./favourite";
import { FaFireAlt } from "react-icons/fa";
import { MdOutlineWatchLater } from "react-icons/md";

function Favorite({ Favorites, deleteFavorite }) {
  

  if (Favorites.length === 0) return <p className="mt-10 ml-5 text-xl">No favorites yet!</p>;

  return (
    <div className="mb-20 mt-10">
      <h1 className="text-3xl ml-2 font-bold mb-5">My Favorites</h1>
      <div className="grid grid-cols-3 gap-4">
        {Favorites.map(recipe => (
          <div key={recipe.id} className="p-4 hover:scale-90 duration-200 shadow rounded">
            <img className="object-cover rounded-[15px] h-100 w-[450px]" src={recipe.image} alt="" />
            <h2 className="text-xl font-semibold">{recipe.name}</h2>
            <ul className="list-disc ml-5">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            <p className="flex gap-4 mt-3">
              <FaFireAlt className=" ml-1 mt-1" />{recipe.time} |
              <MdOutlineWatchLater className="mt-1" />{recipe.calories} kcal
            </p>
          <button
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this item?")) {
                    deleteFavorite(recipe.id);
                  }
                }}
                className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 transition font-bold cursor-pointer"
              >
                Remove
              </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorite;
