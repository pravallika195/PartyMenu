import { useContext } from 'react'
import {SavedRecipesContext} from '../context/SavedRecipesContext'
import {Link} from 'react-router-dom'
import "./SavedDetails.css"

const SavedDetails=()=>{
    const {savedRecipes,removeRecipe}=useContext(SavedRecipesContext);

    return(
        <div className="saved-page">
            <div className="saved-header">
                <div>
                    <h1 className="saved-title">Saved Recipes</h1>
                    <p className="items-count">{savedRecipes.length} recipes saved</p>
                </div>

                <Link to="/" className="back-btn">Back to Menu</Link>
            </div>

            <div className="saved-container">
                {savedRecipes.length>0?(
                    savedRecipes.map(recipe=>(
                        <div className="saved-card" key={recipe.id}>
                            <Link className="saved-link" to={`/menu/${recipe.id}`}>
                                <div className="saved-image-box">
                                    <img className="saved-image" src={recipe.image} alt={recipe.name}/>
                                    <span className={`saved-badge ${recipe.isVeg?"veg":"nonveg"}`}>
                                        {recipe.isVeg?"Veg":"Non-Veg"}
                                    </span>
                                </div>

                                <div className="saved-content">
                                    <p className="saved-category">{recipe.category.toUpperCase()}</p>
                                    <h2 className="saved-name">{recipe.name}</h2>
                                    <p className="saved-description">{recipe.description}</p>
                                    <p className="saved-serving">{recipe.servings}</p>
                                </div>
                            </Link>

                            <button className="remove-btn" onClick={()=>removeRecipe(recipe.id)}>
                                Remove
                            </button>
                        </div>
                    ))
                ):(
                    <div className="saved-empty">
                        <p>No saved recipes yet.</p>
                        <p>Browse the menu.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SavedDetails;