import {useContext} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {AuthContext} from '../context/AuthContext'
import {SavedRecipesContext} from '../context/SavedRecipesContext'
import "./Header.css"

const Header=()=>{
    const {user,logout}=useContext(AuthContext);
    const {savedRecipes}=useContext(SavedRecipesContext);
    const navigate=useNavigate();

    const handleLogout=()=>{
        logout();
        navigate('/signin');
    }

    return(
        <header className="header">
            <div className="header-left">
                <h1>Party Menu</h1>
                <p>Welcome, {user?.name}</p>
            </div>
            <div className="header-right">
                <Link className="header-link" to="/saved-recipes">
                    Saved Recipes <span className="saved-count">{savedRecipes.length}</span>
                </Link>
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </header>
    )
}

export default Header;