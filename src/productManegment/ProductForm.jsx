import React, { useState } from "react";

const ProductForm = ({ handleAddProduct }) => {
  const [error, setError] = useState("");

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;
    // console.log(name, price, quantity);
    if (name.length === 0) {
      setError("Please Provide a Product Name");
      return;
    } else if (price === "" || isNaN(price)) {
      setError("Please Provide a number!!");
      return;
    } else if (price < 0) {
      setError("Price can not be Nagative");
      return;
    } else if (quantity === "" || isNaN(quantity)) {
      setError("Please Provide a number!!");
      return;
    } else if (quantity < 0) {
      setError("Quantity can not be Nagative");
      return;
    } else {
      setError("");
    }

    const newProduct = {
      name,
      price,
      quantity,
    };
    // console.log(newProduct);
    handleAddProduct(newProduct);
  };
  return (
    <div>
      <h2 className="font-semibold mt-4 text-purple-700">
        Product <span className="text-green-600">Table</span>
      </h2>
      <br />
      <form onSubmit={handleProductSubmit}>
        <input
          className=" rounded-2xl border-2 h-10 w-[200px] border-blue-500 bg-gradient-to-r from-red-500 via-pink-300 to-orange-400"
          type="text"
          name="name"
          id=""
          placeholder=" Product Name"
        />
        <br />
        <br />
        <input
          className=" rounded-2xl border-2 h-10 w-[200px] border-blue-500 bg-gradient-to-r from-red-500 via-pink-300 to-orange-400"
          type="text"
          name="price"
          id=""
          placeholder=" Product Price"
        />
        <br />
        <br />
        <input
          className=" rounded-2xl border-2 h-10 w-[200px] border-blue-500 bg-gradient-to-r from-red-500 via-pink-300 to-orange-400"
          type="text"
          name="quantity"
          id=""
          placeholder=" Product Quantity"
        />
        <br />
        <br />
        <input
          className=" rounded-2xl border-2 h-10 w-[150px] border-green-500 bg-gradient-to-r from-red-700 via-pink-400 to-orange-600"
          type="text"
          type="submit"
          value="Submit"
        />
      </form>
      <p>
        <small className="text-red-600 font-semibold">{error}!!!</small>
      </p>
    </div>
  );
};

export default ProductForm;
