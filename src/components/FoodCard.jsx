import {Link} from 'react-router-dom'
import "./FoodCard.css"

const FoodCard=({item})=>{
    return(
        <Link className="food-card" to={`/menu/${item.id}`}>
            <div className="food-image">
                <img src={item.image} alt={item.name}/>
                <span className={item.isVeg?"veg":"nonveg"}>{item.isVeg?"Veg":"Non-Veg"}</span>
            </div>
            <div className="food-content">
                <p className="food-category">{item.category.toUpperCase()}</p>
                <h2>{item.name}</h2>
                <p className="food-desc">{item.description}</p>
                <p className="food-serving">{item.servings}</p>
            </div>
        </Link>
    )
}

export default FoodCard;