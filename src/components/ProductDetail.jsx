import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../redux/productSlice';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProduct: product, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const parseNumber = (priceStr) => {
    if (!priceStr) return 0;
    const cleanStr = String(priceStr).replace(/[^0-9]/g, '');
    return parseInt(cleanStr, 10) || 0;
  };

  const calculateDiscount = (price, currentPrice) => {
    const p = parseNumber(price);
    const cp = parseNumber(currentPrice);
    if (p <= 0 || cp <= 0 || cp >= p) return 0;
    return Math.round(((p - cp) / p) * 100);
  };

  if (loading) {
    return <div className="container"><p style={{ textAlign: 'center' }}>Loading product details...</p></div>;
  }

  if (error || !product) {
    return (
      <div className="container" style={{ textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/" className="btn-blue" style={{ marginTop: '20px' }}>
          Back Home
        </Link>
      </div>
    );
  }

  const discount = calculateDiscount(product.price, product.currentPrice);

  return (
    <div className="container">
      <h1>{product.name}</h1>
      <div className="detail-container">
        <div className="detail-img-box">
          <img
            src={`/images/${product.image || 'laptop1.png'}`}
            alt={product.name}
            className="detail-img"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/laptop1.png';
            }}
          />
        </div>
        <p className="detail-desc">{product.description}</p>
        <p className="detail-price">Price: {product.price} đ</p>
        <p className="detail-current-price">Current Price: {product.currentPrice} đ</p>
        <p className="detail-discount">Discount: {discount} %</p>
        <div className="detail-actions">
          <Link to="/" className="btn-blue">
            Back Home
          </Link>
          <button
            onClick={() => navigate(`/edit/${product.id}`)}
            className="btn-red"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
