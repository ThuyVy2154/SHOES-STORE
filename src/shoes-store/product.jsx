import React from "react";

export default function ProductItem({ item, setStateModal, onAddToCart }) {
  return (
    <div className="card h-100 shadow-sm border-light-subtle">
      <div
        className="p-3 bg-light text-center"
        style={{ cursor: "pointer" }}
        onClick={() => setStateModal(item)}
      >
        <img
          src={item.image}
          alt={item.name}
          className="img-fluid"
          style={{ height: "200px", objectFit: "contain" }}
        />
      </div>

      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5
            className="card-title fs-6 fw-semibold mb-1"
            style={{ cursor: "pointer" }}
            onClick={() => setStateModal(item)}
          >
            {item.name}
          </h5>
          <p className="card-text text-secondary mb-3">{item.price} $</p>
        </div>

        <div className="d-flex gap-2">
          <button
            className="btn btn-dark btn-sm d-inline-flex align-items-center gap-2 px-3"
            onClick={() => onAddToCart(item)}
          >
            <span>add to carts</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
            </svg>
          </button>

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setStateModal(item)}
          >
            Chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}