import "./App.css";
import { Product } from "./components/Product";
import { Header } from "./components/Header";
import { useEffect, useReducer, useState } from "react";
import { CartItems } from "./components/CartItems";
import { FaBagShopping } from "react-icons/fa6";
import axios from "axios";

const initialValue = {
  loading: false,
  error: "",
  posts: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_SUCCESS":
      return {
        loading: false,
        error: "",
        posts: action.payload,
      };
    case "FETCH_ERROR":
      return {
        loading: false,
        error: "Something is wrong!",
        posts: [],
      };
    case "FETCH_PENDING":
      return {
        loading: true,
        error: "",
        posts: [],
      };
    default:
      state;
  }
};

function App() {
  const [state, dispatch] = useReducer(reducer, initialValue);

  const [viewCart, setViewCart] = useState(false);
  useEffect(() => {
    const getData = async () => {
      try {
        dispatch({ type: "FETCH_PENDING" });
        const res = await axios.get(
          " https://api.escuelajs.co/api/v1/products",
        );

        if (res.status === 200) {
          dispatch({ type: "FETCH_SUCCESS", payload: res.data });

          console.log(res.data);
        } else {
          dispatch({ type: "FETCH_ERROR" });
        }
      } catch (error) {
        dispatch({ type: "FETCH_ERROR" });
        console.log(error);
      }
    };
    getData();
  }, []);

  return (
    <>
      <div style={{ backgroundColor: "#E5E5E5" }}>
        {state.loading && <p>Loading...</p>}
        <div
          className="header"
          style={{
            background: "linear-gradient(26deg, #72C6EF, #004E8F)",
          }}
        >
          <Header />
        </div>
        <div style={{}}>
          {!state.loading && state.posts && <Product products={state.posts} />}
        </div>
        <button
          onClick={() => setViewCart(true)}
          style={{
            position: "fixed ",
            bottom: "20px",
            right: "20px",
            zIndex: "1000",
            background: "linear-gradient(26deg, #72C6EF, #004E8F)",
            border: "none",
            borderRadius: "50%",
            padding: "15px",
            cursor: "pointer",
            fontSize: "24px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            transition: "all 0.3s",
          }}
        >
          <FaBagShopping color="white" />
        </button>
        {viewCart && <CartItems setViewCart={setViewCart} />}
      </div>
    </>
  );
}

export default App;
