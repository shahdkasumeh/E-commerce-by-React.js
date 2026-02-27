import { Products } from "./Products";
import "./cssFile/Products.css";

export const Product = ({ products }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        width: "100%",
        justifyContent: "center",
      }}
    >
      {products.map((item) => (
        <Products item={item} key={item.id} />
      ))}
    </div>
  );
};
