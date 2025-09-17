import { useParams } from "react-router-dom"
import { Allrecipes } from "./data"

function ViewPage() { 
  const { id } = useParams()

  // Search for recipe in all categories
  const filterKeed = Allrecipes
    .flatMap(category => category.array) // flatten all recipes
    .find(recipe => recipe.id == id) // find by id

  if (!filterKeed) return <p>Recipe not found</p>

  return (
    <div className="p-5">
        <img src={filterKeed.image} alt={filterKeed.name} className="w-full max-w-md rounded"/>
        <h1 className="text-3xl font-bold mt-3">{filterKeed.name}</h1>
        <h2 className="text-lg text-gray-600">{filterKeed.country}</h2>
        
        <h3 className="mt-3 font-semibold">Ingredients:</h3>
        <ul className="list-disc ml-5">
          {filterKeed.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <p className="mt-3"><strong>Time:</strong> {filterKeed.time}</p>
        <p><strong>Calories:</strong> {filterKeed.calories} kcal</p>

        <h3 className="mt-3 font-semibold">Instructions:</h3>
        <ol className="list-decimal ml-5">
          {filterKeed.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
    </div>
  )
}

export default ViewPage
