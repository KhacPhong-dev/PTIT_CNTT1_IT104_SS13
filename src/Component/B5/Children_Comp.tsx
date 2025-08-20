
import React from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface ChildrenProps {
  product: Product;
}

function Children_Comp({ product }: ChildrenProps) {
  return (
    <div>
      <h3>Thông tin sản phẩm</h3>
      <p>ID: {product.id}</p>
      <p>Tên: {product.name}</p>
      <p>Giá: {product.price} VND</p>
      <p>Số lượng: {product.quantity}</p>
    </div>
  );
}

export default Children_Comp;
