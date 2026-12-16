import React from "react";

export default function Modal({ content, onClose, onAddToCart }) {
  if (!content) return null;

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-lg modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">{content.name}</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body">
            <div className="row align-items-center g-4">
              <div className="col-md-5 text-center">
                <img
                  src={content.image}
                  alt={content.name}
                  className="img-fluid rounded bg-light p-2"
                />
              </div>

              <div className="col-md-7">
                <table className="table table-sm table-borderless mb-0">
                  <tbody>
                    <tr>
                      <th className="text-muted" style={{ width: "35%" }}>
                        Tên sản phẩm:
                      </th>
                      <td className="fw-semibold">{content.name}</td>
                    </tr>
                    <tr>
                      <th className="text-muted">Giá bán:</th>
                      <td className="text-danger fw-bold fs-5">
                        {content.price} $
                      </td>
                    </tr>
                    <tr>
                      <th className="text-muted">Số lượng kho:</th>
                      <td>{content.quantity}</td>
                    </tr>
                    <tr>
                      <th className="text-muted">Mô tả ngắn:</th>
                      <td>{content.shortDescription}</td>
                    </tr>
                    <tr>
                      <th className="text-muted">Chi tiết:</th>
                      <td>{content.description}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => {
                onAddToCart(content);
                onClose();
              }}
            >
              Thêm vào giỏ hàng
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}