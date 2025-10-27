import React from "react";
import Greeting from "./Greeting";
import ShoppingList from "./ShoppingList";
import OrderStatus from "./OrderStatus";

function App() {
  const products = ["Broad", "Milk", "Apple"];
  const orders = [
    { orderId: 123, status: "delivered" },
    { orderId: 124, status: "shipped" },
    { orderId: 125, status: "processing" },
  ];

  return (
    <div>
      <Greeting name="Dmytro" />

      <h2>Shopping list</h2>
      <ShoppingList items={products} />

      <h2>Status orders</h2>
      {orders.map((order) => (
        <OrderStatus
          key={order.orderId}
          orderId={order.orderId}
          status={order.status}
        />
      ))}
    </div>
  );
}

export default App;
