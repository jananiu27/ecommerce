import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import gallery from './ProductGallery.module.css' 
// import minutes from "./assets/minutes.webp"

const rawImg = import.meta.glob(('../../../assets/productGallery/*.{webp,png,jpg,jpeg}'),{eager:true});
const productImg = Object.values(rawImg).map((img) => img.default);

const productName = [
    "Minutes",
    "Mobile & Tablets",
    "Fashion",
    "Electronics",
    "Home & Furniture",
    "TV & Appliances",
    "Flight Booking",
    "Beauty, Food..",
    "Grocery"
];

const products = productImg.map((scr, i) => ({
    image: scr,
    title: productName[i]
}));

const ProductGallery = () => {
    const [hover, setHover] = useState(false);
    
    return (
        <div className={gallery.Categories}>
            {products.map((item, i) => (
                <div className={gallery.items} key={i}>
                    <img src={item.image} className="catImg" />
                    
                    <h4 onMouseEnter={() => setHover(true)}
                        onMouseLeave={() => setHover(false)}>{item.title}
                        {["Fashion", "Electronics", "Home & Furniture", "Beauty, Food.."].includes(item.title) &&
                            (<MdKeyboardArrowDown className={`arrowIcon ${hover? 'rotate' : ''} `} />)}
                    </h4>
                </div>
            ))}
        </div>
    )
}

export default ProductGallery

