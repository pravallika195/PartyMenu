import {Link} from "react-router-dom"
import "./NotFound.css"

const NotFound=()=>{
    const logged=localStorage.getItem("party_menu_token")

    return(
        <div className="notfound-page">
            <div className="notfound-container">
                <h1 className="notfound-code">404</h1>
                <h2 className="notfound-title">Page Not Found</h2>
                <p className="notfound-text">The page you are looking for does not exist or has been Moved.</p>
                <Link className="notfound-btn" to={logged ? "/": "/signin"}>Back to Menu</Link>
            </div>
        </div>
    )
}
export default NotFound;