
import React from 'react';

const products = [
  {
    name: 'Vitamin C Serum',
    price: '₹599',
    image: 'photo-1601049541289-9b1b7bbbfe19'
  },
  {
    name: 'Beauty Cream',
    price: '₹450',
    image: 'photo-1608248543803-ba4f8c70ae0b'
  },
  {
    name: 'Lip Care Kit',
    price: '₹350',
    image: 'photo-1586495777744-4413f21062fa'
  },
  {
    name: 'Skin Care Set',
    price: '₹899',
    image: 'photo-1556229010-6c3f2c9ca5f8'
  }
];

function Products() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <p className="subtitle">OUR COLLECTION</p>
        <h1 className="section-title">Beauty Products</h1>
        <p>Explore our beauty and skincare collection.</p>
      </div>

      <div className="row g-4">
        {products.map((product, index) => (
          <div className="col-md-3 col-sm-6" key={index}>
            <div className="product-card">
              <img
                src={`https://images.unsplash.com/${product.image}?w=600`}
                alt={product.name}
              />
              <div className="p-3 text-center">
                <h5>{product.name}</h5>
                <h5 className="product-price">{product.price}</h5>
                <button
                  className="btn btn-pink w-100"
                  onClick={() => alert(product.name + ' selected!')}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
