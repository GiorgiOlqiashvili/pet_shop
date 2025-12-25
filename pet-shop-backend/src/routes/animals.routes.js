const express = require('express');
const { v4: uuid } = require('uuid');
const animals = require('../data/animals');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(animals);
});

router.get('/:id', (req, res) => {
  const animal = animals.find(a => a.id === req.params.id);
  if (!animal) return res.status(404).json({ message: 'Animal not found' });
  res.json(animal);
});

router.post('/', (req, res) => {
  const newAnimal = {
    id: uuid(),
    name: req.body.name,
    price: req.body.price,
    description: req.body.description,
    isPopular: req.body.isPopular ?? false,
    isStock: req.body.isStock ?? true,
    quantity: req.body.quantity ?? 0
  };

  animals.push(newAnimal);
  res.status(201).json(newAnimal);
});

router.put('/:id', (req, res) => {
  const index = animals.findIndex(a => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Animal not found' });

  animals[index] = { ...animals[index], ...req.body };
  res.json(animals[index]);
});

router.delete('/:id', (req, res) => {
  const index = animals.findIndex(a => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Animal not found' });

  animals.splice(index, 1);
  res.json({ message: 'Animal deleted' });
});

module.exports = router;
