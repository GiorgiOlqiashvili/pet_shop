const express = require('express');
const cors = require('cors');

const animalsRoutes = require('./routes/animals.routes');
const categoriesRoutes = require('./routes/categories.routes');
const animalsWithCategoriesRoutes = require('./routes/animalsWithCategories.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/animals', animalsRoutes);
app.use('/categories', categoriesRoutes);
app.use('/animals-with-categories', animalsWithCategoriesRoutes);

module.exports = app;
