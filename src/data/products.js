import React from "react";

const products = [
  {
    id: 1,
    name: "Diamond Ring",
    price: "₹25,000",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638",
  },
  {
    id: 2,
    name: "Gold Necklace",
    price: "₹45,000",
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a",
  },
  {
    id: 3,
    name: "Silver Bracelet",
    price: "₹10,000",
    image:
      "https://images.unsplash.com/photo-1588444650700-6f8d5d8f4a95",
  },
];

function Products() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Jewellery Collection</h1>

      <div className="product-grid">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>
            <p>{item.price}</p>

            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;