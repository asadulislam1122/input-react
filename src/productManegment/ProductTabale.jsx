import React from "react";

const ProductTabale = ({ products }) => {
  return (
    <div>
      <h3 className="mt-4 text-fuchsia-600 font-semibold">
        Products: {products.length}
      </h3>

      <table style={{ borderSpacing: "10px" }}>
        <thead className="flex gap-4">
          <th className="text-blue-500">No.</th>
          <th className="text-pink-600"> Product</th>
          <th className="text-amber-500"> Price</th>
          <th className=" text-indigo-500">Quantity</th>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={index}>
              <td style={{ fontWeight: "700" }}>({index + 1}).</td>
              <td style={{ color: "green", fontWeight: "600" }}>
                {product.name}
              </td>
              <td style={{ color: "blue", fontWeight: "600" }}>
                {product.price}৳
              </td>
              <td style={{ color: "red", fontWeight: "600" }}>
                {product.quantity}✅
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTabale;
