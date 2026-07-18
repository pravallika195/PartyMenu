import {Routes,Route} from "react-router-dom";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import FoodDetails from "./pages/FoodDetails";
import SavedDetails from "./pages/SavedDetails";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App(){
  return(
      <Routes>
        <Route path="/signin" element={<Login/>}/>
        <Route path="/" element={<ProtectedRoute><Menu/></ProtectedRoute>}/>
        <Route path="/menu/:id" element={<FoodDetails/>}/>
        <Route path="/saved-recipes" element={<SavedDetails/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
  )
}
export default App;