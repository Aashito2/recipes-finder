import Categories from '../category/categories'
import { Route,Routes } from "react-router-dom";
import CategoryPage from '../category/Categorypage'
function Cate(){
 return(
   <>
   
     <Routes>
        <Route path='/' element={ <Categories/>}/>
        <Route path='/Allrecipes/:id' element={<CategoryPage/>}/>
     </Routes>
   </>
 )
}
export default Cate