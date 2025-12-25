import { useEffect, useState } from 'react';
import { api } from '../api/axios';
import { Category } from '../types';

export const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    api.get<Category[]>('/categories').then(res => setCategories(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Categories</h1>
      {categories.map(cat => (
        <p key={cat.id}>{cat.title}</p>
      ))}
    </div>
  );
};
