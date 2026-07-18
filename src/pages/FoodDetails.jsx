import {Link,useParams} from 'react-router-dom'
import {useContext} from 'react'
import {getMenuItemById} from '../data/menuData'
import {SavedRecipesContext} from '../context/SavedRecipesContext'
import "./FoodDetails.css"

const FoodDetails=()=>{
    const {id}=useParams();
    const item=getMenuItemById(id);

    if(!item){
        return <p>Item not found</p>
    }

    const {savedRecipes,addRecipe,removeRecipe}=useContext(SavedRecipesContext);
    const isSaved=savedRecipes.some(recipe=>recipe.id==Number(id));

    const handleSave=()=>{
        if(isSaved){
            removeRecipe(id);
        }
        else{
            addRecipe(item);
        }
    }

    return(
        <div className="details-page">
            <div className="details-top">
                <Link className="back-btn" to="/">← Back to Menu</Link>
                <div className="details-actions">
                    <Link className="saved-link" to="/saved-recipes">Saved Recipes</Link>
                    <button className={isSaved?"saved-btn active":"saved-btn"} onClick={handleSave}> {isSaved?"✓ Saved":"Save Recipe"}</button>
                </div>
            </div>

            <div className="details-card">
                <div className="details-image">
                    <img src={item.image} alt={item.name}/>
                     <span className={item.isVeg?"veg":"nonveg"}>{item.isVeg?"Veg":"Non-Veg"}</span>
                </div>

                <div className="details-content">
                    <div className="details-badges">
                        <span className="category">{item.category.toUpperCase()}</span>
                        
                    </div>

                    <h1>{item.name}</h1>

                    <p className="servings">{item.servings}</p>

                    <p className="description">{item.fullDescription}</p>

                </div>
            </div>
            <div className="ingredients-section">
                <h2>Ingredients</h2>

                <ul className="ingredients">
                    {item.ingredients.map(ing=>(
                        <li key={ing.name}>
                            <span>{ing.name}</span>
                            <span>{ing.quantity}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default FoodDetails;