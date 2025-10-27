import React from "react";

function ShoppingList({ items }) {
  if (items.length === 0) {
    return <p>Shoping list ist empty</p>;
  }

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default ShoppingList;
