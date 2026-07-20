import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchProducts, addProduct, deleteProduct } from '../redux/productSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: products, loading, error } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    currentPrice: '',
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.currentPrice) {
      alert('Please fill in required fields (Name, Price, Current Price)');
      return;
    }
    dispatch(addProduct(formData));
    setFormData({
      name: '',
      description: '',
      price: '',
      currentPrice: '',
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  return (
    <div className="container">
      <h1>Product List</h1>

      {loading && <p style={{ textAlign: 'center' }}>Loading products...</p>}

      {error || (!loading && products.length === 0) ? (
        <div className="no-products">No products found.</div>
      ) : (
        <>
          {/* Activity 1: Product Grid Cards (matching image1.png) */}
          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="card-img-container">
                  <img
                    src={`/images/${product.image || 'laptop1.png'}`}
                    alt={product.name}
                    className="card-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/laptop1.png';
                    }}
                  />
                </div>
                <div className="card-title">{product.name}</div>
                <div className="card-description">{product.description}</div>
                <div className="card-price-old">{product.price} đ</div>
                <div className="card-price-current">{product.currentPrice} đ</div>
                <Link to={`/product/${product.id}`} className="btn-view-details">
                  View Details
                </Link>
              </div>
            ))}
          </div>

          {/* Activity 2: Add Product Form (matching image3.png) */}
          <div className="form-container">
            <h2>Add Product</h2>
            <form onSubmit={handleAddSubmit}>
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
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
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
                <button type="submit" className="btn-blue">
                  Add Product
                </button>
              </div>
            </form>
          </div>

          {/* Activity 2 & 3: Product Management Table (matching image4.png & image5.png) */}
          <div className="table-container">
            <table className="product-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Current Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, index) => (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
                    <td className="name-col">{product.name}</td>
                    <td className="desc-col">{product.description}</td>
                    <td>
                      <span style={{ textDecoration: 'line-through' }}>{product.price} đ</span>
                    </td>
                    <td>{product.currentPrice} đ</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => navigate(`/edit/${product.id}`)}
                          className="btn-edit-sm"
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductList;
