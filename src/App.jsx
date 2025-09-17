import Header from "./component/header"
import Categories from "./category/categories"
import { BrowserRouter, Route,  Routes, Navigate, useLocation } from "react-router-dom"
import FoodDetails from "./app/fooddetails"
import { FavoritesProvider } from "./app/favourite";
import Favorite from "./app/favoritespage";
import { useState } from "react"
import Caty from './pages/caty'
import Home from "./pages/home"
import Login from "./app/login"
import Footer from "./component/footer"
import image1 from './assets/Chicken.jpg'
import spaghetti from './assets/Spaghetti.webp'
import Chocolate from './assets/ChocolateChipCookies.jpg'
import vegetable from './assets/Vegetable.jpg'
import CategoryPage from "./category/Categorypage"
import FavoritesPage from './app/favoritespage'
import Product from './component/section'
import ViewPage from "./category/view"

const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

// Layout wrapper (hide Header/Footer on login page)
const Layout = ({ children }) => {
  const location = useLocation();
  const hideLayout = location.pathname === "/login"; 
  return (
    <>
      {!hideLayout && <Header />}
      {children}
      {/* {!hideLayout && <Footer />} */}
    </>
  );
};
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

function App(){
  
 const [query,setquery]=useState("")
  const [Favorites, setfavor]=useState([])
  // const addFavorite=(recipes)=>{
  const toggleFavorite=(Allrecipes)=>{
    if(Favorites.find((fav)=>fav.id=== Allrecipes.id)){
      
       setfavor(Favorites.filter((fav) => fav.id !== Allrecipes.id));
    }
    else {
      
      setfavor([...Favorites, Allrecipes]);
    }

  };

      const deleteFavorite = (id) => {
    setfavor(Favorites.filter((fav) => fav.id !== id));
  };

  

  return(<>
   <BrowserRouter>
    <FavoritesProvider>
      <Layout>
        <Routes>
        <Route path="/" element={<Home Favorites={Favorites} toggleFavorite={toggleFavorite} />} />
         <Route path="/*" element={<Caty />} />
        <Route path="/categories" element={<Categories Favorites={Favorites} toggleFavorite={toggleFavorite} />} />         
         <Route path="/favoritespage" element={<PrivateRoute><Favorite  Favorites={Favorites} deleteFavorite={deleteFavorite} /></PrivateRoute>} /> 
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/login" element={<Login />}/>
          <Route path="/view/:id" element={<ViewPage />} />
         
        </Routes>
       
      </Layout>
      </FavoritesProvider>
    </BrowserRouter>
  
  </>)} export default App