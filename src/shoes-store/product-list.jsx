import React from "react";
import ProductItem from "./product";

export default function ProductList({
  productsData,
  setStateModal,
  onAddToCart,
}) {
  return (
    <div className="row g-4">
      {productsData.map((product) => (
        <div key={product.id} className="col-12 col-sm-6 col-lg-4">
          <ProductItem
            item={product}
            setStateModal={setStateModal}
            onAddToCart={onAddToCart}
          />
        </div>
      ))}
    </div>
  );
}