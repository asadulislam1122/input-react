import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductTabale from "./ProductTabale";
import Footer from "./Footer";

const ProductMenegment = () => {
  const [products, setProduct] = useState([]);
  const handleAddProduct = (newProduct) => {
    const newProducts = [...products, newProduct];
    setProduct(newProducts);
  };
  2;
  return (
    <div>
      <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
      <ProductTabale products={products}></ProductTabale>
      <Footer></Footer>
    </div>
  );
};

export default ProductMenegment;
