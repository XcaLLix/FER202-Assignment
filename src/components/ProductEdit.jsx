import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchProductById, updateProduct } from '../redux/productSlice';

const ProductEdit = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentProduct, loading } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    currentPrice: '',
    image: '',
  });

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (currentProduct) {
      setFormData({
        name: currentProduct.name || '',
        description: currentProduct.description || '',
        price: currentProduct.price || '',
        currentPrice: currentProduct.currentPrice || '',
        image: currentProduct.image || 'laptop1.png',
      });
    }
  }, [currentProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProduct({ id, ...formData }))
      .unwrap()
      .then(() => {
        navigate(`/product/${id}`);
      })
      .catch((err) => {
        alert('Failed to update product: ' + err);
      });
  };

  if (loading && !currentProduct) {
    return <div className="container"><p style={{ textAlign: 'center' }}>Loading product...</p></div>;
  }

  return (
    <div className="container">
      <h1>Edit Product</h1>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Description:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>Price:</label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Current Price:</label>
            <input
              type="text"
              name="currentPrice"
              value={formData.currentPrice}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-actions">
            <Link to="/" className="btn-blue">
              Back Home
            </Link>
            <button type="submit" className="btn-red">
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductEdit;
