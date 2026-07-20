import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/products';

const defaultProducts = [
  {
    "id": "1",
    "name": "Laptop LG Gram 2023 14ZD90R-G.AX52A5",
    "description": "Intel Core i5-1340P | RAM 8GB LPDDR5 | SSD 256GB NVMe | Màn hình 14 inch WUXGA (1920x1200) IPS | Siêu mỏng nhẹ 999g",
    "price": "25.990.000",
    "currentPrice": "20.990.000",
    "image": "laptop1.png",
    "brand": "LG",
    "category": "Ultra Lightweight",
    "rating": 4.8,
    "stock": 15,
    "isFeatured": true
  },
  {
    "id": "2",
    "name": "Laptop ACER Aspire 3 A315-59-51X8",
    "description": "Intel Core i5-1235U | RAM 8GB DDR4 | SSD 512GB NVMe | Màn hình 15.6 inch FHD (1920x1080) | Windows 11 Bản Quyền",
    "price": "17.990.000",
    "currentPrice": "11.990.000",
    "image": "laptop2.jpg",
    "brand": "Acer",
    "category": "Office & Student",
    "rating": 4.5,
    "stock": 28,
    "isFeatured": false
  },
  {
    "id": "3",
    "name": "Laptop Dell Vostro 5630 i5P085W11GRU",
    "description": "Intel Core i5-1340P | RAM 8GB DDR5 | SSD 512GB NVMe | Màn hình 16 inch FHD+ (1920x1200) | Iris Xe Graphics | Vỏ Nhôm Premium",
    "price": "23.190.000",
    "currentPrice": "19.990.000",
    "image": "laptop3.png",
    "brand": "Dell",
    "category": "Office & Student",
    "rating": 4.7,
    "stock": 20,
    "isFeatured": true
  },
  {
    "id": "4",
    "name": "Laptop MSI Katana 15 B13VEK-252VN",
    "description": "Intel Core i7-13620H | RAM 8GB DDR5 | SSD 512GB NVMe | RTX 4050 6GB | Màn hình 15.6 inch FHD 144Hz | Bàn phím RGB 4-Zone",
    "price": "24.990.000",
    "currentPrice": "22.990.000",
    "image": "laptop4.png",
    "brand": "MSI",
    "category": "Gaming",
    "rating": 4.9,
    "stock": 10,
    "isFeatured": true
  },
  {
    "id": "5",
    "name": "Laptop ASUS TUF Gaming F15 FX507ZC4-HN099W",
    "description": "Intel Core i7-12700H | RAM 8GB DDR4 | SSD 512GB NVMe | RTX 3050 4GB | Màn hình 15.6 inch FHD 144Hz IPS | Chuẩn độ bền Quân đội",
    "price": "26.990.000",
    "currentPrice": "23.490.000",
    "image": "laptop5.jpg",
    "brand": "ASUS",
    "category": "Gaming",
    "rating": 4.6,
    "stock": 14,
    "isFeatured": false
  },
  {
    "id": "6",
    "name": "Laptop ASUS Vivobook A1505VA-L1114W",
    "description": "Intel Core i5-13500H | RAM 16GB DDR4 | SSD 512GB NVMe | Màn hình 15.6 inch FHD OLED rực rỡ | Vỏ kháng khuẩn Asus Antimicrobial",
    "price": "20.990.000",
    "currentPrice": "17.190.000",
    "image": "laptop6.png",
    "brand": "ASUS",
    "category": "Office & Student",
    "rating": 4.8,
    "stock": 22,
    "isFeatured": true
  },
  {
    "id": "7",
    "name": "Laptop Acer Predator Helios Neo PHN16-71-7460",
    "description": "Intel Core i7-13700HX | RAM 8GB DDR5 | SSD 512GB NVMe | RTX 4050 6GB | Màn hình 16 inch QHD+ 165Hz 100% sRGB",
    "price": "38.990.000",
    "currentPrice": "38.490.000",
    "image": "laptop7.jpg",
    "brand": "Acer",
    "category": "Gaming",
    "rating": 4.9,
    "stock": 5,
    "isFeatured": true
  },
  {
    "id": "8",
    "name": "Laptop MSI Modern 14 C7M 220VN",
    "description": "AMD Ryzen 5 7530U | RAM 8GB DDR4 | SSD 512GB NVMe | Màn hình 14.0 inch FHD IPS | Thiết kế mỏng nhẹ 1.4kg",
    "price": "12.990.000",
    "currentPrice": "10.990.000",
    "image": "laptop8.jpg",
    "brand": "MSI",
    "category": "Office & Student",
    "rating": 4.4,
    "stock": 30,
    "isFeatured": false
  },
  {
    "id": "9",
    "name": "Laptop Gaming Acer Nitro 5 Tiger AN515-58-773Y",
    "description": "Intel Core i7-12700H | RAM 8GB DDR4 | SSD 512GB NVMe | RTX 3050Ti 4GB | Màn hình 15.6 inch FHD 144Hz | Hệ thống tản nhiệt kép",
    "price": "31.990.000",
    "currentPrice": "25.490.000",
    "image": "laptop9.png",
    "brand": "Acer",
    "category": "Gaming",
    "rating": 4.7,
    "stock": 8,
    "isFeatured": false
  },
  {
    "id": "10",
    "name": "Laptop Acer Swift 3 SF314-512-56QN",
    "description": "Intel Core i5-1240P | RAM 16GB LPDDR4X | SSD 512GB NVMe | Màn hình 14 inch QHD IPS 100% sRGB | Vỏ nhôm nguyên khối sang trọng",
    "price": "21.990.000",
    "currentPrice": "17.490.000",
    "image": "laptop10.png",
    "brand": "Acer",
    "category": "Ultra Lightweight",
    "rating": 4.6,
    "stock": 12,
    "isFeatured": false
  }
];

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL, { timeout: 3000 });
      return response.data;
    } catch (error) {
      // Return default products on connection error so UI displays properly
      return defaultProducts;
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, { getState, rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`, { timeout: 3000 });
      return response.data;
    } catch (error) {
      const state = getState();
      const localItem = state.products.items.find((item) => String(item.id) === String(id));
      if (localItem) return localItem;
      const defaultItem = defaultProducts.find((item) => String(item.id) === String(id));
      if (defaultItem) return defaultItem;
      return rejectWithValue('Product not found');
    }
  }
);

export const addProduct = createAsyncThunk(
  'products/addProduct',
  async (newProduct, { rejectWithValue }) => {
    const productWithId = {
      ...newProduct,
      id: newProduct.id || Date.now().toString(),
      image: newProduct.image || 'laptop1.png',
    };
    try {
      const response = await axios.post(API_URL, productWithId, { timeout: 3000 });
      return response.data;
    } catch (error) {
      return productWithId;
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`, { timeout: 3000 });
      return id;
    } catch (error) {
      return id;
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async (updatedProduct, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${updatedProduct.id}`, updatedProduct, { timeout: 3000 });
      return response.data;
    } catch (error) {
      return updatedProduct;
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: defaultProducts,
    currentProduct: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.items = defaultProducts;
      })
      // fetchProductById
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // addProduct
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // deleteProduct
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => String(item.id) !== String(action.payload));
      })
      // updateProduct
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => String(item.id) === String(action.payload.id));
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        state.currentProduct = action.payload;
      });
  },
});

export const { clearCurrentProduct } = productSlice.actions;
export default productSlice.reducer;
