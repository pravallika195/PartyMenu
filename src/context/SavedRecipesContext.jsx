import {createContext,useState} from "react";

const SavedRecipesContext=createContext();

function SavedRecipesProvider({children}){
    const [savedRecipes,setSavedRecipes]=useState(JSON.parse(localStorage.getItem('party_menu_saved_recipes')) || []);

    const addRecipe=(recipe)=>{
        const exists = savedRecipes.some(item => item.id===recipe.id);
        if(exists) return;
        setSavedRecipes([...savedRecipes,recipe]);
        localStorage.setItem('party_menu_saved_recipes',JSON.stringify([...savedRecipes,recipe]));
    }

    const removeRecipe=(id)=>{
        setSavedRecipes(savedRecipes.filter(recipe=>recipe.id!=id));
        localStorage.setItem('party_menu_saved_recipes',JSON.stringify(savedRecipes.filter(recipe=>recipe.id!=id)));
    }

    return(
        <SavedRecipesContext.Provider value={{savedRecipes,addRecipe,removeRecipe}}>
            {children}
        </SavedRecipesContext.Provider>
    )
}

export {SavedRecipesContext,SavedRecipesProvider};