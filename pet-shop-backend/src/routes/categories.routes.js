const express = require('express');
const { v4: uuid } = require('uuid');
const categories = require('../data/categories');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(categories);
});

router.post('/', (req, res) => {
  const category = {
    id: uuid(),
    title: req.body.title,
    description: req.body.description
  };

  categories.push(category);
  res.status(201).json(category);
});

router.put('/:id', (req, res) => {
  const index = categories.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Category not found' });

  categories[index] = { ...categories[index], ...req.body };
  res.json(categories[index]);
});

router.delete('/:id', (req, res) => {
  const index = categories.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Category not found' });

  categories.splice(index, 1);
  res.json({ message: 'Category deleted' });
});

module.exports = router;
