const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// Import routes
const authRoutes = require('./router/authRoutes');
const productRoutes = require('./router/productRoutes');
// const adminRoutes = require('./router/adminRoutes');

// Import Middleware

app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
const PORT = process.env.PORT || 3001;

//all routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
// app.use('/api/admin', adminRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});