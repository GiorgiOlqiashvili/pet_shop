const express = require('express');
const { v4: uuid } = require('uuid');
const relations = require('../data/animalsWithCategories');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(relations);
});

router.post('/', (req, res) => {
  const relation = {
    id: uuid(),
    animal_id: req.body.animal_id,
    category_id: req.body.category_id
  };

  relations.push(relation);
  res.status(201).json(relation);
});

router.delete('/:id', (req, res) => {
  const index = relations.findIndex(r => r.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Relation not found' });

  relations.splice(index, 1);
  res.json({ message: 'Relation deleted' });
});

module.exports = router;
