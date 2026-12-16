import React, { useState } from "react";
import dataJson from "./data.json";
import ProductList from "./product-list";
import Modal from "./modal";
import Cart from "./cart";

export default function ShoesStore() {
  const [listShoes] = useState(dataJson);
  const [listCart, setListCart] = useState([]);
  const [productDetail, setProductDetail] = useState(null);
  const [isOpenCart, setIsOpenCart] = useState(false);
  const [activeTab, setActiveTab] = useState("shop");

  const setStateModal = (product) => {
    setProductDetail(product);
  };

  const handleCloseModal = () => {
    setProductDetail(null);
  };

  const handleAddToCart = (product) => {
    setListCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === product.id);
      if (existingIndex !== -1) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, cartQuantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId, delta) => {
    setListCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, cartQuantity: item.cartQuantity + delta }
            : item
        )
        .filter((item) => item.cartQuantity > 0)
    );
  };

  const handleRemoveFromCart = (productId) => {
    setListCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const totalCartItems = listCart.reduce(
    (total, item) => total + item.cartQuantity,
    0
  );

  return (
    <div className="container-fluid min-vh-100 bg-white">
      <div className="row min-vh-100">
        {/* Sidebar trái */}
        <aside className="col-12 col-md-2 border-end py-4 px-3 bg-light">
          <div
            className="d-flex flex-column gap-2 sticky-top"
            style={{ top: "1.5rem" }}
          >
            <button
              className={`btn text-start ${
                activeTab === "home"
                  ? "border border-primary text-primary bg-white fw-semibold"
                  : "btn-light text-dark"
              }`}
              onClick={() => setActiveTab("home")}
            >
              Home
            </button>

            <button
              className={`btn text-start ${
                activeTab === "shop"
                  ? "border border-primary text-primary bg-white fw-semibold"
                  : "btn-light text-dark"
              }`}
              onClick={() => setActiveTab("shop")}
            >
              Shop
            </button>

            <hr />

            <button
              className="btn btn-dark d-flex justify-content-between align-items-center"
              onClick={() => setIsOpenCart(true)}
            >
              <span>Giỏ hàng</span>
              <span className="badge bg-danger rounded-pill">
                {totalCartItems}
              </span>
            </button>
          </div>
        </aside>

        {/* Danh sách sản phẩm */}
        <main className="col-12 col-md-10 py-4 px-4">
          <h2 className="text-center fw-normal mb-4">Shoes shop</h2>

          {activeTab === "home" ? (
            <div className="p-5 bg-light rounded-3 text-center">
              <h3 className="fw-bold mb-3">Chào mừng đến với Shoes Shop</h3>
              <p className="text-muted mb-4">
                Khám phá bộ sưu tập 12 mẫu giày Adidas &amp; Nike chính hãng.
              </p>
              <button
                className="btn btn-dark px-4"
                onClick={() => setActiveTab("shop")}
              >
                Xem danh sách sản phẩm
              </button>
            </div>
          ) : (
            <ProductList
              productsData={listShoes}
              setStateModal={setStateModal}
              onAddToCart={handleAddToCart}
            />
          )}
        </main>
      </div>

      {/* Modal chi tiết sản phẩm */}
      <Modal
        content={productDetail}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />

      {/* Modal giỏ hàng */}
      <Cart
        listCart={listCart}
        isOpen={isOpenCart}
        onClose={() => setIsOpenCart(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
      />
    </div>
  );
}