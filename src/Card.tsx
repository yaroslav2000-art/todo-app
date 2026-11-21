interface ProductCardProps {
  title: string;
  price: number;
  inStock: boolean;
  tags: string[];
  onAddToCart: () => void;
  discount?: number;
}

import React from "react";

export default function Card({
  title,
  price,
  inStock,
  tags,
  onAddToCart,
  discount,
}: ProductCardProps) {
  return (
    <>
      <h2>
        {title}

        {discount !== undefined && "SALE"}
      </h2>
      <span style={{ color: "red" }}>{discount && "SALE"}</span>
      <p>${price}</p>
      <p>{inStock ? "In stock" : "Out of stock"}</p>
      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <button disabled={!inStock} onClick={() => onAddToCart()}>
        Add to Cart
      </button>
    </>
  );
}
