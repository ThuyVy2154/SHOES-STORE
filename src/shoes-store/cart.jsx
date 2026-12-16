import React from "react";

export default function Cart({
  listCart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemove,
}) {
  if (!isOpen) return null;

  const totalPrice = listCart.reduce(
    (total, item) => total + item.price * item.cartQuantity,
    0
  );

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">Giỏ hàng của bạn</h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body">
            {listCart.length === 0 ? (
              <p className="text-center text-muted my-4">
                Giỏ hàng hiện đang trống.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Mã</th>
                      <th>Hình ảnh</th>
                      <th>Tên sản phẩm</th>
                      <th className="text-center">Số lượng</th>
                      <th className="text-end">Đơn giá</th>
                      <th className="text-end">Thành tiền</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {listCart.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: "64px",
                              height: "44px",
                              objectFit: "contain",
                            }}
                          />
                        </td>
                        <td className="fw-medium">{item.name}</td>
                        <td className="text-center">
                          <div className="btn-group btn-group-sm">
                            <button
                              className="btn btn-outline-dark"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                            >
                              -
                            </button>
                            <span className="btn btn-light disabled text-dark fw-semibold">
                              {item.cartQuantity}
                            </span>
                            <button
                              className="btn btn-outline-dark"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="text-end">{item.price} $</td>
                        <td className="text-end fw-semibold">
                          {item.price * item.cartQuantity} $
                        </td>
                        <td className="text-end">
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => onRemove(item.id)}
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="5" className="text-end fw-bold fs-5">
                        Tổng tiền:
                      </td>
                      <td className="text-end fw-bold fs-5 text-danger">
                        {totalPrice} $
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>

          <div className="modal-footer">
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