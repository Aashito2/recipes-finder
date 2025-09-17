// import { GrFavorite } from "react-icons/gr";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { Allrecipes } from "./categories";
import { MdOutlineWatchLater } from "react-icons/md";
import { FaFireAlt } from "react-icons/fa";


function Categories({ Allrecipes, addFavorite, Favorites , toggleFavorite }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
      {Allrecipes.map((recipe) => {
        const isFavorite = Favorites.some((fav) => fav.id === recipe.id);

        return (
          <div key={recipe.id} className="my-10 mx-5 shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
              <img
                src={recipe.img}
                alt={recipe.name}
                className="w-full h-78 object-cover object-center  rounded-lg 
             transition-transform duration-600 ease-in-out 
             hover:scale-105 hover:shadow-lg shadow-md hover:shadow-xl transition-shadow duration-600"
              />
              <div
               onClick={() => toggleFavorite(recipe)}
                className={`absolute top-5 right-3 text-2xl h-8 w-8 bg-white rounded-full shadow-md p-1 hover:scale-110 transition  text-center px-1 py-1 cursor-pointer ${
                  isFavorite ? "text-red-500" : "text-gray-500"
                }`}
              >
                {/* <GrFavorite /> */}
                 <FaHeart />
              </div>
            </div>

            <div className="flex justify-between px-2 align-center py-2">
              <h1 className="text-2xl font-bold">{recipe.name}</h1>
              <h1 className="text-lg font-bold">${recipe.price}</h1>
            </div>

            <div className="pl-2 h-10 w-full bg-[#437057] text-center py-1 text-white text-2xl font-bold">
              {/* <Link to={/food/${recipe.id}}>View</Link> */}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Categories;
// import { useParams } from "react-router-dom";
// import { Allrecipes } from "./categories";
// import { MdOutlineWatchLater } from "react-icons/md";
// import { FaFireAlt } from "react-icons/fa";

// function CategoryPage() {
//   const { id } = useParams();
//   const category = Allrecipes.find(item => item.id === parseInt(id));

//   if (!category) return <p>Category not found</p>;

//   return (
//     <div className="mb-20 mt-10">
//       <h1 className="text-3xl ml-2 font-bold mb-5">{category.name}</h1>
//       <div className="grid grid-cols-3 gap-4">
//         {category.array.map(recipe => (
//           <div key={recipe.id} className="p-4 hover:scale-90 duration-200 shadow rounded">
//             <img className="object-cover rounded-[15px] h-100 w-[450px]" src={recipe.image} alt="" />
//             <h2 className="text-xl font-semibold">{recipe.name}</h2>
//            <ul className="list-disc ml-5">
//                 {recipe.ingredients.map((item, index) => (
//                   <li key={index}>{item}</li>
//                 ))}
//             </ul>
//             <p className="flex gap-4 mt-3"><FaFireAlt className=" ml-1 mt-1" />{recipe.time} |<MdOutlineWatchLater className="mt-1" />{recipe.calories} kcal</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default CategoryPage;
