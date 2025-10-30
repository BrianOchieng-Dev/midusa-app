//import { FaArrowRight } from "react-icons/fa";  
import './Card.css'

function Card({icon, text}){
    return(
        <div className="s-card">
            <h1>{icon}</h1>
            <h3>{text}</h3>
        </div>
    )
}
export default Card;