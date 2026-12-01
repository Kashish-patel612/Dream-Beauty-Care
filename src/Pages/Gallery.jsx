
import React from 'react';

const images = [
  'photo-1522335789203-aabd1fc54bc9',
  'photo-1487412720507-e7ab37603c6f',
  'photo-1512496015851-a90fb38ba796',
  'photo-1515377905703-c4788e51af15',
  'photo-1600334129128-685c5582fd35',
  'photo-1616394584738-fc6e612e71b9'
];

function Gallery() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <p className="subtitle">OUR BEAUTY WORLD</p>
        <h1 className="section-title">Our Gallery</h1>
      </div>
      <div className="row g-3">
        {images.map((image, index) => (
          <div className="col-md-4 col-sm-6" key={index}>
            <img
              className="gallery-image"
              src={`https://images.unsplash.com/${image}?w=700`}
              alt={`Beauty gallery ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
