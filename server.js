const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3005;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sample hardcoded data
const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 30,
    city: 'New York'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    age: 25,
    city: 'Los Angeles'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    age: 40,
    city: 'Chicago'
  }
];

const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    category: 'Electronics',
    inStock: true,
    description: 'High-performance laptop for work and gaming'
  },
  {
    id: 2,
    name: 'Smartphone',
    price: 699.99,
    category: 'Electronics',
    inStock: true,
    description: 'Latest smartphone with advanced features'
  },
  {
    id: 3,
    name: 'Coffee Maker',
    price: 89.99,
    category: 'Appliances',
    inStock: false,
    description: 'Automatic coffee maker for your morning brew'
  },
  {
    id: 4,
    name: 'Running Shoes',
    price: 129.99,
    category: 'Sports',
    inStock: true,
    description: 'Comfortable running shoes for athletes'
  }
];

const orders = [
  {
    id: 1,
    userId: 1,
    productId: 1,
    quantity: 1,
    totalPrice: 999.99,
    orderDate: '2024-01-15',
    status: 'delivered'
  },
  {
    id: 2,
    userId: 2,
    productId: 2,
    quantity: 2,
    totalPrice: 1399.98,
    orderDate: '2024-01-16',
    status: 'shipped'
  },
  {
    id: 3,
    userId: 3,
    productId: 4,
    quantity: 1,
    totalPrice: 129.99,
    orderDate: '2024-01-17',
    status: 'pending'
  }
];

// Helper function to generate next ID
const getNextId = (array) => {
  return array.length > 0 ? Math.max(...array.map(item => item.id)) + 1 : 1;
};

// Routes

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Sample Node.js Backend API on port 3005',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      products: '/api/products',
      orders: '/api/orders'
    }
  });
});

// Users endpoints
app.get('/api/users', (req, res) => {
  res.json({
    success: true,
    data: users,
    count: users.length
  });
});

app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  res.json({
    success: true,
    data: user
  });
});

app.post('/api/users', (req, res) => {
  const { name, email, age, city } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email are required'
    });
  }
  
  const newUser = {
    id: getNextId(users),
    name,
    email,
    age: age || null,
    city: city || null
  };
  
  users.push(newUser);
  
  res.status(201).json({
    success: true,
    data: newUser,
    message: 'User created successfully'
  });
});

app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  const { name, email, age, city } = req.body;
  users[userIndex] = {
    ...users[userIndex],
    ...(name && { name }),
    ...(email && { email }),
    ...(age !== undefined && { age }),
    ...(city !== undefined && { city })
  };
  
  res.json({
    success: true,
    data: users[userIndex],
    message: 'User updated successfully'
  });
});

app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  users.splice(userIndex, 1);
  
  res.json({
    success: true,
    message: 'User deleted successfully'
  });
});

// Products endpoints
app.get('/api/products', (req, res) => {
  const { category, inStock } = req.query;
  let filteredProducts = products;
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (inStock !== undefined) {
    const stockFilter = inStock === 'true';
    filteredProducts = filteredProducts.filter(p => p.inStock === stockFilter);
  }
  
  res.json({
    success: true,
    data: filteredProducts,
    count: filteredProducts.length
  });
});

app.get('/api/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

app.post('/api/products', (req, res) => {
  const { name, price, category, inStock, description } = req.body;
  
  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      message: 'Name, price, and category are required'
    });
  }
  
  const newProduct = {
    id: getNextId(products),
    name,
    price: parseFloat(price),
    category,
    inStock: inStock !== undefined ? inStock : true,
    description: description || ''
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct,
    message: 'Product created successfully'
  });
});

// Orders endpoints
app.get('/api/orders', (req, res) => {
  const { userId, status } = req.query;
  let filteredOrders = orders;
  
  if (userId) {
    filteredOrders = filteredOrders.filter(o => o.userId === parseInt(userId));
  }
  
  if (status) {
    filteredOrders = filteredOrders.filter(o => 
      o.status.toLowerCase() === status.toLowerCase()
    );
  }
  
  // Include user and product details
  const ordersWithDetails = filteredOrders.map(order => {
    const user = users.find(u => u.id === order.userId);
    const product = products.find(p => p.id === order.productId);
    
    return {
      ...order,
      user: user ? { name: user.name, email: user.email } : null,
      product: product ? { name: product.name, price: product.price } : null
    };
  });
  
  res.json({
    success: true,
    data: ordersWithDetails,
    count: ordersWithDetails.length
  });
});

app.get('/api/orders/:id', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  const user = users.find(u => u.id === order.userId);
  const product = products.find(p => p.id === order.productId);
  
  res.json({
    success: true,
    data: {
      ...order,
      user: user ? { name: user.name, email: user.email } : null,
      product: product ? { name: product.name, price: product.price } : null
    }
  });
});

app.post('/api/orders', (req, res) => {
  const { userId, productId, quantity } = req.body;
  
  if (!userId || !productId || !quantity) {
    return res.status(400).json({
      success: false,
      message: 'User ID, Product ID, and quantity are required'
    });
  }
  
  const user = users.find(u => u.id === parseInt(userId));
  const product = products.find(p => p.id === parseInt(productId));
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  if (!product.inStock) {
    return res.status(400).json({
      success: false,
      message: 'Product is out of stock'
    });
  }
  
  const newOrder = {
    id: getNextId(orders),
    userId: parseInt(userId),
    productId: parseInt(productId),
    quantity: parseInt(quantity),
    totalPrice: product.price * parseInt(quantity),
    orderDate: new Date().toISOString().split('T')[0],
    status: 'pending'
  };
  
  orders.push(newOrder);
  
  res.status(201).json({
    success: true,
    data: newOrder,
    message: 'Order created successfully'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server is running on http://0.0.0.0:${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}`);
  console.log(`🌐 Network access: http://192.168.1.231:${PORT}`);
  console.log(`👥 Users endpoint: http://localhost:${PORT}/api/users`);
  console.log(`🛍️  Products endpoint: http://localhost:${PORT}/api/products`);
  console.log(`📦 Orders endpoint: http://localhost:${PORT}/api/orders`);
});

module.exports = app;
