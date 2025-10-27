import React from "react";

function OrderStatus({ orderId, status }) {
  return (
    <p>
      Order {orderId}: {status}
    </p>
  );
}

export default OrderStatus;
