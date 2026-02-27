import { useContext } from "react";
import "./cssFile/CartItem.css";
import { ShoppingCartContext } from "../context/ShoppingCartContext";

export const CartItems = ({ setViewCart }) => {
  const { cartItems, setCartItems } = useContext(ShoppingCartContext);

  // دالة لتفريغ السلة
  const handleDeleteAll = () => {
    setCartItems([]);
  };

  return (
    <div>
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "white",
          padding: "20px",
          boxShadow: "0 0 10px rgba(0,0,0,0.3)",
          zIndex: 1000,
          width: "400px",
          maxHeight: "80vh",
          overflow: "auto",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #ddd",
            paddingBottom: "10px",
          }}
        >
          <h2>Your Cart Items</h2>
        </div>

        {/* محتوى السلة */}
        <div
          style={{ padding: "10px 0", maxWidth: "100px" }}
          className="cartContainer"
        >
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                <img src={item.images} />
                <p>{item.title}</p>
                <p>Price: {item.price} $</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Total price*/}
        {cartItems.length > 0 && (
          <p style={{ fontWeight: "bold", margin: "10px 0", color: "#2ecc71" }}>
            Total Price: {cartItems.reduce((sum, item) => sum + item.price, 0)}{" "}
            $
          </p>
        )}

        {/* زر إغلاق إضافي */}
        <button
          style={{
            background: "#ADB5BD",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
            width: "100%",
          }}
          onClick={() => setViewCart(false)}
        >
          close
        </button>

        {/* Delete All button - يظهر فقط عندما يكون في عناصر */}
        {cartItems.length > 0 && (
          <button
            style={{
              background: "#dc3545", // لون أحمر للتحذير
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
              cursor: "pointer",
              width: "100%",
              marginBottom: "10px",
              fontWeight: "bold",
              marginTop: "10px",
            }}
            onClick={handleDeleteAll}
          >
            🗑️ Delete All Items
          </button>
        )}
      </div>

      {/* خلفية مظللة عند فتح النافذة */}

      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          zIndex: 999,
        }}
      />
    </div>
  );
};
