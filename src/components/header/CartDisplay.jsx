import { Link } from "react-router-dom";
import style from "./cartDisplay.module.css"

const Cart =()=>{
    return(
        <Link to="/cart" className={style.cart}>
            <svg>
                <use href="../img/icons.svg#icon-cart"></use>
            </svg>
            <div className={style.cart__count}>
                <span>0</span>
            </div>
        </Link>
    )
}

export default Cart;