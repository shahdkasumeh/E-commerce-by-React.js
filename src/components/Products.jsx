import "./cssFile/Products.css";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import toast from "react-hot-toast";
import { ShoppingCartContext } from "../context/ShoppingCartContext";
import { useContext } from "react";

export const Products = ({ item }) => {
  const { setCartItems } = useContext(ShoppingCartContext);

  const handleClick = (item) => {
    toast.success("add to Cart");
    setCartItems((prev) => {
      return [...prev, item];
    });
  };
  return (
    <div className="products-grid" style={{}}>
      <ul>
        <li key={item.id}>
          <img src={item.images} />
          <p>{item.title}</p>
          <p style={{ display: "flex", paddingLeft: "35px" }}>
            Rate:{" "}
            {Array(4)
              .fill(0)
              .map((_, index) => (
                <div key={index}>
                  <FaStar color="yellow" />
                </div>
              ))}
          </p>
          <p>Price: {item.price} $</p>
          <button
            className="btn"
            type="button"
            onClick={() => handleClick(item)}
          >
            <MdOutlineShoppingCart size="15px" color="white" />
          </button>
        </li>
      </ul>
    </div>
  );
};
