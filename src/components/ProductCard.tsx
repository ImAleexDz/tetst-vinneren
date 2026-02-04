import { type Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img 
          src={product.image} 
          className="card-img-top p-3" 
          alt={product.title}
          style={{ height: '250px', objectFit: 'contain' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title" style={{ minHeight: '60px', fontSize: '1rem' }}>
            {product.title}
          </h5>
          <div className="mt-auto">
            <p className="card-text fw-bold text-success fs-4">
              ${product.price.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
